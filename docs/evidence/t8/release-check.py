"""Focused release/source/privacy checks; reuses T6 scanner patterns without its recovery suite."""
from pathlib import Path
import ast, re, json, subprocess, hashlib, io
from datetime import datetime, timezone
from PIL import Image

root=Path.cwd();out=root/'docs/evidence/t8'
commit='127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06'
prior='090012aeeeb36bf86fc8833980fbb14ec61a3b6c'
def git(*args):return subprocess.check_output(['git',*args])
sha=lambda b:hashlib.sha256(b).hexdigest()
assert git('rev-parse','HEAD').decode().strip()==commit
tree=ast.parse((root/'docs/evidence/t6/security-check.py').read_text(encoding='utf-8'))
expr=next(n.value for n in tree.body if isinstance(n,ast.Assign) and any(isinstance(t,ast.Name) and t.id=='patterns' for t in n.targets))
patterns=eval(compile(ast.Expression(expr),'T6 patterns','eval'),{'re':re})
findings=[]
def scan(data,label):
 for name,pattern in patterns.items():
  if name=='private_contact' and label.endswith('security-check.py'):continue
  if pattern.search(data):findings.append({'location':label,'category':name,'value':'[NOT LOGGED]'})
extensions={'.js','.cjs','.py','.ps1','.html','.css','.md','.csv','.json','.txt','.yml','.yaml','.mmd','.puml','.svg'}
source=[]
for rel in git('ls-tree','-r','--name-only',commit,'src').decode().splitlines():
 blob=git('show',commit+':'+rel);disk=(root/rel).read_bytes()
 text=Path(rel).suffix in extensions
 same=blob.replace(b'\r\n',b'\n')==disk.replace(b'\r\n',b'\n') if text else blob==disk
 assert same,rel
 if text:scan(blob,'release source: '+rel)
 source.append({'path':rel,'bytes':len(blob),'sha256':sha(blob),'workingCheckoutMatches':same})
newobjects=git('rev-list','--objects','--all','^'+prior).decode().splitlines()
scanned=[];prohibited=[]
for line in newobjects:
 parts=line.split(' ',1)
 if len(parts)!=2:continue
 oid,rel=parts
 if rel.lower().startswith(('course-materials/','personal-photos/','ai-transcripts/')) or rel in ('01_Report.docx','03_AI_Evidence.docx') or re.search(r'(^|/)\.env(?:\.|$)',rel):prohibited.append(rel)
 if Path(rel).suffix.lower() in extensions and git('cat-file','-t',oid).strip()==b'blob':
  scan(git('cat-file','blob',oid),'new reachable blob '+oid[:12]+': '+rel);scanned.append(oid)
images=[]
for rel in [s['path'] for s in source if s['path'].endswith('.webp')]:
 blob=git('show',commit+':'+rel)
 with Image.open(io.BytesIO(blob)) as im:
  assert not im.getexif() and not any(im.info.get(k) for k in ['exif','xmp','iptc'])
  images.append({'path':rel,'dimensions':list(im.size),'EXIF_XMP_IPTC_absent':True})
private_files=[p for p in (root/'personal-photos').glob('*') if p.is_file()]
assert all(subprocess.run(['git','check-ignore','-q','--',p.relative_to(root).as_posix()]).returncode==0 for p in private_files)
screens=[]
for name in ['student-uploaded-files.png','student-public-website.png']:
 p=out/name
 with Image.open(p) as im:im.verify()
 with Image.open(p) as im:screens.append({'path':p.relative_to(root).as_posix(),'dimensions':list(im.size),'sha256':sha(p.read_bytes()),'provenance':'Exact student attachment copy; no agent screenshot or independent timestamp inference'})
r={'dateUTC':datetime.now(timezone.utc).isoformat(),'timezone':'Asia/Qyzylorda','deployedSourceCommit':commit,
 'finalSubmissionCommit':'NOT SELECTED','v1.0':'NOT CREATED HERE',
 'patternSource':'Unchanged T6 security-check.py patterns; no recovery/browser suite executed',
 'newCommitsSincePriorScan':int(git('rev-list','--count',prior+'..'+commit)),
 'newHistoricalTextBlobsScanned':len(scanned),'patternCategories':list(patterns),'findings':findings,
 'newProhibitedHistoryPaths':prohibited,'sourceFiles':source,'imageMetadata':images,'privateOriginalsIgnored':True,
 'studentScreenshotCopies':screens,'result':'PASS' if not findings and not prohibited else 'FAIL',
 'limits':'Scoped pattern/path review of current committed source and objects added since the T6 scan baseline; prior history evidence reused, not rerun. Not proof of absence of every secret, hosted file, cookie, provider behavior or remote-only history. No credential values logged.'}
(out/'release-security.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:r[k] for k in ['newCommitsSincePriorScan','newHistoricalTextBlobsScanned','findings','newProhibitedHistoryPaths','result']}))
