from pathlib import Path
import subprocess,json,re,os,tarfile,io,zipfile,tempfile,hashlib,platform
from PIL import Image
root=Path(__file__).resolve().parents[3]
out=Path(os.environ.get('T6_OUTPUT_DIR',Path(__file__).parent));out.mkdir(parents=True,exist_ok=True)
os.chdir(root)
def git(*args):
 p=subprocess.run(['git',*args],capture_output=True)
 if p.returncode:raise RuntimeError('Git command failed: '+args[0])
 return p.stdout
# No values, source lines, author identities or remote credentials are emitted.
patterns={
'private_key':re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----'),
'github_token':re.compile(rb'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b'),
'aws_access_key':re.compile(rb'\b(?:AKIA|ASIA)[A-Z0-9]{16}\b'),
'google_api_key':re.compile(rb'\bAIza[A-Za-z0-9_-]{30,}\b'),
'openai_like_key':re.compile(rb'\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{25,}\b'),
'credential_assignment':re.compile(rb'''(?im)^\s*(?:export\s+)?(?:[A-Z_]*(?:PASSWORD|SECRET|API_KEY|ACCESS_TOKEN))\s*[:=]\s*["']?[^\s"'<>]{12,}'''),
'url_password':re.compile(rb'https?://[^\s/@:]+:[^\s/@]+@'),
'private_contact':re.compile(rb'(?i)(?:mailto:|tel:)[^\s"<>]+')}
findings=[]
def scan(data,label):
 for name,pattern in patterns.items():
  if name=='private_contact' and label.endswith('security-check.py'):continue # scanner's own regex syntax, not a contact value
  if pattern.search(data):findings.append({'location':label,'category':name,'value':'[REDACTED; no matching value logged]'})
# Scan tracked authored UTF-8 text, including evidence scripts, plus current uncommitted authored source/docs.
current=(git('ls-files','-z')+git('ls-files','--others','--exclude-standard','-z')).decode('utf-8').split('\0')
texts=[]
for rel in current:
 if rel and Path(rel).suffix.lower() in {'.js','.cjs','.py','.ps1','.html','.css','.md','.csv','.json','.txt','.yml','.yaml','.mmd','.puml','.svg'} and (root/rel).is_file():
  data=(root/rel).read_bytes();scan(data,'working tree: '+rel);texts.append(rel)
# Enumerate every reachable history object once; inspect text blobs and prohibited historical paths.
objects=git('rev-list','--objects','--all').decode('utf-8').splitlines()
blobs=[];bad_paths=[]
for line in objects:
 parts=line.split(' ',1)
 if len(parts)!=2:continue
 sha,rel=parts
 if any(rel.lower().startswith(p) for p in ('course-materials/','personal-photos/','ai-transcripts/')) or rel in ('01_Report.docx','03_AI_Evidence.docx') or re.search(r'(^|/)\.env(?:\.|$)',rel):bad_paths.append({'path':rel,'object':sha})
 if Path(rel).suffix.lower() in {'.js','.cjs','.py','.ps1','.html','.css','.md','.csv','.json','.txt','.yml','.yaml','.mmd','.puml','.svg'}:blobs.append((sha,rel))
for sha,rel in blobs:
 scan(git('cat-file','blob',sha),'history blob '+sha[:12]+': '+rel)
# Existing ignored original-photo paths must stay untracked and ignored; inspect names only.
private=list((root/'personal-photos').glob('*'))
ignored=[]
for p in private:
 if p.is_file():
  rel=p.relative_to(root).as_posix()
  code=subprocess.run(['git','check-ignore','-q','--',rel]).returncode
  ignored.append(code==0)
assert all(ignored)
images=[]
for p in sorted((root/'src/assets/images').glob('*.webp')):
 with Image.open(p) as im:
  assert not im.getexif() and not im.info.get('exif') and not im.info.get('xmp') and not im.info.get('iptc')
  images.append({'path':p.relative_to(root).as_posix(),'size':list(im.size),'metadataAbsent':['EXIF','XMP','IPTC']})
# Verify Git object connectivity without altering refs or working files.
fsck=subprocess.run(['git','fsck','--no-reflogs','--connectivity-only'],capture_output=True)
assert fsck.returncode==0
archive=git('-c','core.autocrlf=false','archive','--format=tar','HEAD','src')
recovered=0
with tarfile.open(fileobj=io.BytesIO(archive)) as tf:
 for member in tf.getmembers():
  if member.isfile():
   assert tf.extractfile(member).read()==git('show','HEAD:'+member.name)
   recovered+=1
# Separate local backup of current uncommitted source, outside public repository.
backup_dir=Path(tempfile.mkdtemp(prefix='tsis06-source-recovery-'))
backup=backup_dir/'source-backup.zip'
source=[p for p in (root/'src').rglob('*') if p.is_file() and p.name!='.gitkeep']
with zipfile.ZipFile(backup,'w',compression=zipfile.ZIP_DEFLATED) as z:
 for p in source:z.write(p,p.relative_to(root).as_posix())
with zipfile.ZipFile(backup) as z:
 assert z.testzip() is None
 for p in source:assert z.read(p.relative_to(root).as_posix())==p.read_bytes()
report={'date':'2026-12-07','python':platform.python_version(),'git':git('--version').decode().strip(),'head':git('rev-parse','HEAD').decode().strip(),'reachableCommitCount':int(git('rev-list','--count','--all')),'authoredTextFilesScanned':len(texts),'historicalTextBlobsScanned':len(blobs),'patternCategories':list(patterns),'findings':findings,'prohibitedHistoricalPaths':bad_paths,'privateOriginalsIgnored':all(ignored),'publicImageMetadata':images,'gitConnectivityExit':fsck.returncode,'archiveCheckoutConversion':'core.autocrlf=true changes text archive bytes to CRLF; recovery verification uses a per-command core.autocrlf=false override for exact Git blob equality. No repository config changed.','headSourceFilesRecoveredAndCompared':recovered,'currentSourceFilesBackedUpAndCompared':len(source),'backupLocation':'[PRIVACY REDACTION: local temporary directory]/source-backup.zip','result':'PASS' if not findings and not bad_paths else 'FAIL','limits':'Pattern-based credential/contact scan and prohibited path review, not proof of absence of every secret or private fact. All reachable local refs examined; remote-only/deleted unreachable history not examined. Source archive and backup roundtrip verified locally, not a remote disaster-recovery exercise.'}
(out/'security-results.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k not in ['publicImageMetadata','head']},ensure_ascii=False))
raise SystemExit(0 if report['result']=='PASS' else 1)
