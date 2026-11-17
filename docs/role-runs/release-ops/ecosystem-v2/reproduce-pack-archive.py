"""Recreate the recorded Pack archive from a built, isolated Git checkout."""

import argparse
from gzip import GzipFile
from hashlib import sha256
import json
from os import link
from pathlib import Path
import subprocess
import tarfile
from tempfile import TemporaryDirectory


PINNED_FILES = {
    "app": "app.js",
    "theme": "theme.css",
    "entry": "journeys/index.html",
    "catalog": "journeys/catalog.json",
    "manifest": "journeys/manifest.json",
    "ecosystemEntry": "journeys/ecosystem/index.html",
    "ecosystemCatalog": "journeys/ecosystem/catalog.json",
}
REVOKED_ITEM_FIXTURE = "docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json"


def file_sha(path):
    result = sha256()
    with path.open("rb") as contents:
        for block in iter(lambda: contents.read(1024 * 1024), b""):
            result.update(block)
    return result.hexdigest()


def check(actual, expected, artifact):
    if actual != expected:
        raise SystemExit(f"{artifact} differs from the freeze: expected {expected}, got {actual}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("record", type=Path, help="Pack candidate release record containing freeze")
    parser.add_argument("checkout", type=Path, help="The exact candidate checkout after npm run build")
    parser.add_argument("output", type=Path, help="Path to the new preview.tar.gz")
    args = parser.parse_args()
    freeze = json.loads(args.record.read_text())["freeze"]
    checkout = args.checkout.resolve(strict=True)
    output = args.output.parent.resolve(strict=True) / args.output.name
    dist = checkout / "dist"
    if dist.resolve() in output.parents:
        raise SystemExit("Write preview.tar.gz outside dist.")
    if output.exists() or output.is_symlink():
        raise SystemExit(f"Output already exists: {output}")

    for key, rev in [("commit", "HEAD"), ("tree", "HEAD^{tree}")]:
        actual = subprocess.check_output(["git", "-C", str(checkout), "rev-parse", rev], text=True).strip()
        check(actual, freeze[key], key)
    check(file_sha(checkout / "package-lock.json"), freeze["build"]["packageLockSha256"], "package-lock.json")
    check(file_sha(checkout / REVOKED_ITEM_FIXTURE), freeze["fixtureSha256"], REVOKED_ITEM_FIXTURE)
    for key, path in PINNED_FILES.items():
        check(file_sha(dist / path), freeze["fingerprints"][key], path)

    files = []
    for path in sorted(dist.rglob("*")):
        if path.is_symlink() or not (path.is_file() or path.is_dir()):
            raise SystemExit(f"Unsupported build output: {path}")
        if path.is_file():
            files.append(path)
    check(len(files), freeze["archiveFileCount"], "archive file count")

    with TemporaryDirectory(prefix=".pack-archive-", dir=output.parent) as temp:
        package = Path(temp) / output.name
        with package.open("wb") as raw:
            with GzipFile(filename="", mode="wb", compresslevel=9, fileobj=raw, mtime=0) as compressed:
                with tarfile.open(mode="w", fileobj=compressed, format=tarfile.USTAR_FORMAT) as archive:
                    for path in files:
                        entry = tarfile.TarInfo(path.relative_to(dist).as_posix())
                        entry.size = path.stat().st_size
                        entry.mode = 0o644
                        with path.open("rb") as contents:
                            archive.addfile(entry, contents)
        digest = file_sha(package)
        check(digest, freeze["archiveSha256"], "archive SHA-256")
        link(package, output)
    print(f"{digest}  {output}")


if __name__ == "__main__":
    main()
