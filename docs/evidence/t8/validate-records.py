"""T8 evidence/document checks only; no website tests or requests."""
from pathlib import Path
import csv,io,json,subprocess,collections,hashlib
from datetime import datetime,timezone

root=Path.cwd();out=root/'docs/evidence/t8';baseline='127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06'
def git(*args):return subprocess.check_output(['git',*args]).decode('utf-8').replace('\r\n','\n')
assert git('rev-parse','HEAD').strip()==baseline
assert not git('diff','--cached','--name-only').strip()
assert not git('tag','--list','v1.0').strip()
assert not git('diff','--name-only','--','src','ai','docs/evidence/t7','docs/requirements.csv','docs/07_reflection.md').strip()
changed=git('diff','--name-only').splitlines()
assert set(changed)=={'AGENTS.md','README.md','docs/04_testing.md','docs/06_deployment.md','docs/tests.csv'},changed
new=git('ls-files','--others','--exclude-standard').splitlines()
assert new and all(p.startswith('docs/evidence/t8/') for p in new)
old=git('show',baseline+':docs/tests.csv')
current=(root/'docs/tests.csv').read_text(encoding='utf-8').replace('\r\n','\n')
assert current.startswith(old)
rows=list(csv.DictReader(io.StringIO(current)));prior=list(csv.DictReader(io.StringIO(old)))
assert len(prior)==58 and rows[:58]==prior and len(rows)==79
assert current.splitlines()[0]=='test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix'
assert all(len(r)==10 and None not in r and r['result'] in {'PASS','FAIL'} for r in rows)
assert len({r['test_id'] for r in rows})==66
assert collections.Counter(r['result'] for r in rows)=={'PASS':66,'FAIL':13}
assert [r['test_id'] for r in rows[58:]]==[f'T-{i:02}' for i in range(47,68)]
assert collections.Counter(r['result'] for r in rows[58:])=={'PASS':17,'FAIL':4}
ac={r['id'] for r in csv.DictReader(io.StringIO((root/'docs/requirements.csv').read_text(encoding='utf-8'))) if r['type']=='AC'}
assert len(ac)==20 and ac<={r['ac_id'] for r in rows}
for r in rows:
 assert not r['ac_id'] or r['ac_id'] in ac
 for name in r['evidence'].split('; '):assert (root/name.split('#')[0]).is_file(),name
reports={p.name:json.loads(p.read_text(encoding='utf-8')) for p in out.rglob('*.json')}
b=reports['browser-observations.json'];m=reports['student-manual-results.json'];s=reports['source-consistency.json'];security=reports['release-security.json']
assert len(b['matrix'])==9 and all(c['scrollWidth']==c['clientWidth'] and c['anchorsPassed']==8 and c['categoriesPassed']==6 and c['exposedSubjects']==20 for c in b['matrix'])
assert all(c['match'] and c['metadataMatch'] for c in s['localeChecks'])
assert s['assetChecks'][0]['LFNormalizedEqual'] and len(s['imageDecodedChecks'])==4
assert not s['decodedImagesMatch'] and all(not c['decodedRGBPixelsEqual'] for c in s['imageDecodedChecks'])
assert m['performance']['decodedBodyBytes']==148559 and m['performance']['performanceAPIEntries']==8
assert m['network']['HTTPSRequests']==8 and m['network']['dataURIEntries']==1
assert m['cookie']['name']=='__test' and m['cookie']['value']=='[INTENTIONALLY NOT COLLECTED]'
assert all(v=='UNCONFIRMED' for v in m['storage'].values())
assert security['result']=='PASS' and security['newHistoricalTextBlobsScanned']==57
assert security['newCommitsSincePriorScan']==2 and not security['findings'] and not security['newProhibitedHistoryPaths']
for p in security['sourceFiles']:
 blob=subprocess.check_output(['git','show',baseline+':'+p['path']])
 assert hashlib.sha256(blob).hexdigest()==p['sha256']
for name in ['docs/06_deployment.md','docs/04_testing.md','README.md','AGENTS.md']:
 text=(root/name).read_text(encoding='utf-8')
 assert 'Task #08' in text or name.endswith('06_deployment.md')
 assert 'AC-18' in text and 'pending' in text.lower() and 'D-01' in text
 assert '127ec10' in text
deployment=(root/'docs/06_deployment.md').read_text(encoding='utf-8')
for marker in ['## Hosting platforms (all must use HTTPS)','## Public URL','## Release tag','## Launch date','## Screenshots','## Checks on hosted site','## Hosting limitations']:
 assert marker in deployment
assert '148559' in deployment and 'Secure=false' in deployment and 'does not verify hosted reduced-motion-enabled' in deployment
diff=subprocess.run(['git','diff','--check'],capture_output=True,text=True)
assert diff.returncode==0,diff.stdout+diff.stderr
r={'dateUTC':datetime.now(timezone.utc).isoformat(),'timezone':'Asia/Qyzylorda','result':'PASS','baseline':baseline,
 'headIndexSourceAIHistoricalEvidenceUnchanged':True,'v1.0Absent':True,'changedTrackedPaths':changed,'newPathsAtValidation':new,
 'prior58CSVRowsAndNormalizedTextPreserved':True,'csvRows':79,'distinctTestIds':66,'T8ExecutionRows':21,'T8PASS':17,'T8FAIL':4,
 'all20ACReferenced':True,'evidenceReferencesExist':True,'parsedJSONReports':len(reports),'diffCheckExit':0,
 'AC18':'PENDING','AC08Hosted':'FAIL D-01 privacy copy requires separate authorization',
 'limits':'Record checks do not resolve raw-origin image mismatch,tool-versus-student scroll observations,storage/reduced-motion/failure coverage or profile availability. No website tests rerun by this validator.'}
(out/'integrity.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:r[k] for k in ['result','csvRows','T8ExecutionRows','T8PASS','T8FAIL','diffCheckExit','AC18']}))
