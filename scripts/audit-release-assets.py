from pathlib import Path
import json,hashlib,collections,re
root=Path.cwd();src=root/'src';manifest=json.loads((src/'asset-manifest.json').read_text())['assets'];files=[p for p in (src/'assets').rglob('*') if p.is_file()];refs=collections.defaultdict(list)
for p in [*src.rglob('*.js'),src/'style.css',src/'index.html']:
 for name in set(re.findall(r'assets/[a-zA-Z0-9_./-]+',p.read_text())):refs[name].append(str(p.relative_to(root)))
assert set(refs)==set(manifest),(set(refs)-set(manifest),set(manifest)-set(refs))
assert all((src/n).stat().st_size for n in manifest)
hashes=collections.defaultdict(list)
for p in files:hashes[hashlib.sha256(p.read_bytes()).hexdigest()].append(str(p.relative_to(root)))
rest=[]
for p in files:
 if str(p.relative_to(src)) in manifest:continue
 name=p.name;uses=[]
 for base in ['Design','scripts','tests']:
  for doc in (root/base).rglob('*'):
   if doc.is_file() and doc.suffix in ['.md','.json','.py','.cjs','.txt'] and name in doc.read_text(errors='replace'):uses.append(str(doc.relative_to(root)))
 rest.append({'path':str(p.relative_to(root)),'bytes':p.stat().st_size,'historical_references':uses,'decision':'retain: license text, prior art, test or reproducibility; not embedded by manifest'})
audio=json.loads((root/'Design/Chapter-03/AUDIO-IMPORTS-323.json').read_text());verified={757207,411981,133099,179348,212181,831394,749880,864881};lic=[]
for key,x in audio.items():
 p=src/x['game_file'];assert hashlib.sha256(p.read_bytes()).hexdigest()==x['game_sha256'],key
 lic.append({'asset':key,'source':x['source'],'url':x.get('url'),'runtime_hash_matches':True,'license_review':'CC0 displayed on Freesound listing (checked 2026-12-14)' if x.get('freesound_id') in verified else 'Prior CC0 selection; listing inaccessible in this check' if x.get('freesound_id') else 'User-supplied composition; confirm distribution rights with creator/provider'})
report={'release':'0.3.39','asset_files':len(files),'manifest_entries':len(manifest),'registered_bytes':sum((src/n).stat().st_size for n in manifest),'references':dict(sorted(refs.items())),'nonembedded':rest,'byte_identical_groups':[v for v in hashes.values() if len(v)>1],'audio_ledger':lic,'deletions':[],'decision':'Retain historical art and duplicate handle (distinct registered references and provenance); no destructive source cleanup or unproven compression changes.'}
(root/'Design/Chapter-03/REPOSITORY-AUDIT-339.json').write_text(json.dumps(report,indent=2)+'\n');print(len(files),len(manifest),len(rest),len(lic),'hashes checked')
