"""Package the complete built H5, including its generated journey directory."""
import gzip
import hashlib
import json
import shutil
import subprocess
import sys
import tarfile
from pathlib import Path

root = Path.cwd()
destination = Path(sys.argv[1]).resolve()
site = destination / "site"
destination.mkdir(parents=True, exist_ok=True)
shutil.copytree(root / "dist", site)

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

files = {path.relative_to(site).as_posix(): digest(path)
         for path in sorted(site.rglob("*")) if path.is_file()}
paths = {
    "app": "app.js", "theme": "theme.css", "entry": "journeys/index.html",
    "catalog": "journeys/catalog.json", "manifest": "journeys/manifest.json",
}
for relative in paths.values():
    assert relative in files, relative
archive = destination / "preview.tar.gz"
with archive.open("wb") as output:
    with gzip.GzipFile(filename="", mode="wb", fileobj=output, mtime=0) as compressed:
        with tarfile.open(fileobj=compressed, mode="w|") as bundle:
            for relative in files:
                path = site / relative
                metadata = bundle.gettarinfo(str(path), arcname=relative)
                metadata.uid = metadata.gid = metadata.mtime = 0
                metadata.uname = metadata.gname = ""
                metadata.mode = 0o644
                with path.open("rb") as contents:
                    bundle.addfile(metadata, contents)

record = {
    "date": "2026-11-17",
    "baseCommit": "0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69",
    "productCommit": subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip(),
    "branch": "codex/role-09-buyer-clarity",
    "scope": "Role 09 local H5 buyer clarity",
    "origin": "http://127.0.0.1:19012/",
    "buildCommand": "npm run build",
    "packageCommand": "python3 qa/freeze-buyer-clarity.py <empty-output-directory>",
    "archiveSha256": digest(archive),
    "files": len(files),
    "fingerprints": {key: files[relative] for key, relative in paths.items()},
    "htmlSha256": files["index.html"],
    "legacyFixtureSha256": digest(root / "docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json"),
}
(destination / "freeze.json").write_text(json.dumps(record, indent=2) + "\n")
(destination / "archive-files.json").write_text(json.dumps(files, indent=2) + "\n")
print(json.dumps(record, indent=2))
