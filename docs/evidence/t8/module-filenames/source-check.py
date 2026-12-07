from pathlib import Path
import json,hashlib,subprocess
from lxml import html
out=Path(__file__).parent
sha=lambda b:hashlib.sha256(b).hexdigest()
before=json.loads((out/'before-state.json').read_text())
moves={'src/assets/main.js':'src/assets/main-t8.js','src/assets/localization.js':'src/assets/localization-t8.js','src/content/translations.js':'src/content/translations-t8.js'}
reversals={'src/index.html':('./assets/main-t8.js','./assets/main.js?v=t8-20261207'),'src/assets/main-t8.js':('./localization-t8.js','./localization.js?v=t8-20261207'),'src/assets/localization-t8.js':('../content/translations-t8.js','../content/translations.js?v=t8-20261207')}
for old,h in before['sourceHashes'].items():
 new=moves.get(old,old); data=Path(new).read_bytes()
 if new in reversals:
  a,b=reversals[new]; text=data.decode('utf-8').replace(a,b)
  # Before source uses CRLF for existing files; compare both newline representations.
  assert h in (sha(text.encode()),sha(text.replace('\n','\r\n').encode())),new
 else:assert sha(data)==h,new
for old in moves:assert not Path(old).exists()
assert sorted(p.as_posix() for p in Path('src').rglob('*') if p.suffix in ['.html','.css','.js'])==sorted(['src/index.html','src/assets/styles.css','src/assets/navigation.js',*moves.values()])
t=json.loads(Path('src/content/translations-t8.js').read_text(encoding='utf-8').split('export const translations = ')[1].strip().removesuffix(';'))
def flatten(x,p=''):
 return {p+'.'+k:v for k,v in x.items()} if all(not isinstance(v,dict) for v in x.values()) else {kk:vv for k,v in x.items() for kk,vv in (flatten(v,p+'.'+k).items() if isinstance(v,dict) else [(p+'.'+k,v)])}
assert flatten(t['en']).keys()==flatten(t['ru']).keys()==flatten(t['kk']).keys()
for locale in t:assert 'InfinityFree' in t[locale]['sections']['privacy']['copy']
page=html.fromstring(Path('src/index.html').read_text(encoding='utf-8'))
assert page.xpath('//*[@data-i18n="sections.privacy.copy"]')[0].text==t['en']['sections']['privacy']['copy']
node=Path.home()/'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
syntax=[]
for p in [*Path('src').rglob('*.js'),out/'local-check.cjs']:
 r=subprocess.run([str(node),'--check',str(p)],capture_output=True,text=True);assert r.returncode==0,r.stderr;syntax.append(str(p))
assert all(sha(Path(p).read_bytes())==h for p,h in before['historicalEvidenceHashes'].items())
files=['content/translations-t8.js','assets/localization-t8.js','assets/main-t8.js','index.html']
manifest=[{'order':i+1,'local':'src/'+p,'uploadTo':'htdocs/'+p,'bytes':len((Path('src')/p).read_bytes()),'sha256':sha((Path('src')/p).read_bytes())} for i,p in enumerate(files)]
(out/'upload-manifest.json').write_text(json.dumps({'state':'Local working revision; NOT deployed or committed','files':manifest},indent=2)+'\n')
r={'id':'T-90','result':'PASS','sixAuthoredFiles':True,'oldModulesAbsent':True,'onlyImportAndEntryReferencesChangedSinceBeforeState':True,'localeKeyParity':True,'privacyAndFallbackMatch':True,'syntaxChecked':syntax,'historicalEvidencePreserved':True}
(out/'source-results.json').write_text(json.dumps(r,indent=2)+'\n');print(json.dumps(r))
