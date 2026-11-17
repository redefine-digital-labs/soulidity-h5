"""Read back a frozen H5 archive before independently exercising it in Chrome."""

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path, PurePosixPath
import tarfile
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

FILES = {
    "app": "app.js",
    "theme": "theme.css",
    "entry": "journeys/index.html",
    "catalog": "journeys/catalog.json",
    "manifest": "journeys/manifest.json",
    "ecosystemEntry": "journeys/ecosystem/index.html",
    "ecosystemCatalog": "journeys/ecosystem/catalog.json",
}


def digest(stream):
    hasher = hashlib.sha256()
    for chunk in iter(lambda: stream.read(1024 * 1024), b""):
        hasher.update(chunk)
    return hasher.hexdigest()


def check(condition, message):
    if not condition:
        raise ValueError(message)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("freeze", type=Path)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--origin", required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()

    url = urlsplit(args.origin)
    check(url.scheme == "http" and url.hostname in {"127.0.0.1", "::1", "localhost"}
          and url.path in {"", "/"} and not url.query and not url.fragment
          and not url.username and not url.password,
          "Use the independently served loopback archive root.")
    freeze = json.loads(args.freeze.read_text())
    with args.archive.open("rb") as stream:
        archive_sha = digest(stream)
    check(archive_sha == freeze["archiveSha256"], "Archive SHA-256 differs from freeze.")

    file_paths = set()
    checked = {}
    core = {FILES[name]: expected for name, expected in freeze["fingerprints"].items()}
    additional = freeze.get("additionalFingerprints", {})
    check(not core.keys() & additional.keys(), "Additional fingerprints overlap core paths.")
    expected_by_path = {**core, **additional}
    with tarfile.open(args.archive, mode="r:*") as archive:
        for member in archive:
            path = PurePosixPath(member.name)
            check(not path.is_absolute() and ".." not in path.parts, f"Invalid archive path {path}")
            if member.isdir():
                continue
            check(member.isfile() and str(path) not in file_paths, f"Invalid archive file {path}")
            file_paths.add(str(path))
            if str(path) in expected_by_path:
                with archive.extractfile(member) as stream:
                    checked[str(path)] = digest(stream)
    check(checked == expected_by_path, "Archive file fingerprints differ from freeze.")
    check(len(file_paths) == freeze["archiveFileCount"], "Archive file count differs from freeze.")

    for web_path, expected in expected_by_path.items():
        expected_url = urljoin(args.origin, web_path)
        with urlopen(expected_url, timeout=10) as response:
            check(response.status == 200 and response.url == expected_url,
                  f"Unexpected HTTP response for {web_path}")
            check(digest(response) == expected, f"HTTP bytes differ for {web_path}")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps({
        "commit": freeze["commit"],
        "archiveSha256": archive_sha,
        "archiveFileCount": len(file_paths),
        "origin": args.origin,
        "fingerprints": freeze["fingerprints"],
        **({"additionalFingerprints": additional} if additional else {}),
        "checkedAt": datetime.now(timezone.utc).isoformat(),
    }, indent=2) + "\n")


if __name__ == "__main__":
    main()
