"""Freeze the unified static bytes and exact source commit for independent replay."""
import gzip,hashlib,json,shutil,subprocess,sys,tarfile
from pathlib import Path
root=Path.cwd(); dest=Path(sys.argv[1]).resolve(); dest.mkdir(parents=True,exist_ok=True)
site=dest/'site'; shutil.copytree(root/'dist',site)
digest=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
files={p.relative_to(site).as_posix():digest(p) for p in sorted(site.rglob('*')) if p.is_file()}
archive=dest/'preview.tar.gz'
with archive.open('wb') as output:
 with gzip.GzipFile(filename='',mode='wb',fileobj=output,mtime=0) as compressed:
  with tarfile.open(fileobj=compressed,mode='w|') as bundle:
   for relative in files:
    path=site/relative; info=bundle.gettarinfo(str(path),arcname=relative)
    info.uid=info.gid=info.mtime=0;info.uname=info.gname='';info.mode=0o644
    with path.open('rb') as contents:bundle.addfile(info,contents)
paths={'app':'app.js','theme':'theme.css','entry':'journeys/index.html','catalog':'journeys/catalog.json','manifest':'journeys/manifest.json','index':'index.html','guide':'journeys/clarity-guide.html'}
record={'date':'2026-11-17','baseCommit':'0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69','commit':subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip(),'branch':subprocess.check_output(['git','branch','--show-current'],text=True).strip(),'scope':'Unified H5 clarity CL01–CL22; simulated ledger','origin':'http://127.0.0.1:52919/','buildCommand':'npm run build','archivePath':str(archive),'archiveSha256':digest(archive),'files':len(files),'fingerprints':{k:files[v] for k,v in paths.items()},'legacyFixtureSha256':digest(root/'docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json')}
(dest/'freeze.json').write_text(json.dumps(record,indent=2)+'\n');(dest/'archive-files.json').write_text(json.dumps(files,indent=2)+'\n');print(json.dumps(record,indent=2))
