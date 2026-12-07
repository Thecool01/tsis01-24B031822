from pathlib import Path
import json,subprocess,hashlib
from lxml import html
root=Path.cwd();out=Path(__file__).parent
git=lambda p:subprocess.check_output(['git','show','127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06:'+p]).decode('utf-8').replace('\r\n','\n')
new=json.loads(Path('src/content/translations.js').read_text(encoding='utf-8').split('export const translations = ')[1].strip().removesuffix(';'))
old=json.loads(git('src/content/translations.js').split('export const translations = ')[1].strip().removesuffix(';'))
def flat(x,p=''):
 result={}
 for k,v in x.items():
  key=p+'.'+k if p else k
  if isinstance(v,dict):result.update(flat(v,key))
  else:result[key]=v
 return result
for lang in ['kk','ru','en']:
 a,b=flat(old[lang]),flat(new[lang]);assert a.keys()==b.keys()
 assert [k for k in a if a[k]!=b[k]]==['sections.privacy.copy']
 assert 'InfinityFree' in b['sections.privacy.copy']
assert flat(new['kk']).keys()==flat(new['ru']).keys()==flat(new['en']).keys()
page=html.fromstring(Path('src/index.html').read_text(encoding='utf-8'))
assert page.xpath('//*[@data-i18n="sections.privacy.copy"]')[0].text==new['en']['sections']['privacy']['copy']
inventory=Path('docs/02_content_privacy.md').read_text(encoding='utf-8')
assert all(new[l]['sections']['privacy']['copy'] in inventory for l in new)
for name in ['src/index.html','src/assets/main.js','src/assets/localization.js']:
 s=Path(name).read_text(encoding='utf-8').replace('t8-20261207','t7-20261207')
 if name.endswith('index.html'):s=s.replace(new['en']['sections']['privacy']['copy'],old['en']['sections']['privacy']['copy'])
 assert s==git(name),name
node=Path.home()/'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
syntax=[]
for name in ['src/assets/main.js','src/assets/navigation.js','src/assets/localization.js','src/content/translations.js','docs/evidence/t8/corrections/hosted-focused.cjs','docs/evidence/t8/corrections/local-privacy-check.cjs']:
 r=subprocess.run([str(node),'--check',name],capture_output=True,text=True);assert r.returncode==0,(name,r.stderr);syntax.append({'file':name,'exit':r.returncode})
refs=''.join(Path(n).read_text(encoding='utf-8') for n in ['src/index.html','src/assets/main.js','src/assets/localization.js']);assert refs.count('?v=t8-20261207')==5 and '?v=t7-' not in refs
files=['index.html','assets/main.js','assets/localization.js','content/translations.js']+['assets/images/'+n+'-480.webp' for n in ['portrait','graduation','guitar','medals']]
manifest=[]
for rel in files:
 b=(root/'src'/rel).read_bytes()
 if rel.endswith('.webp'):assert b==subprocess.check_output(['git','show','127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06:src/'+rel])
 manifest.append({'local':'src/'+rel,'uploadTo':'htdocs/'+rel,'bytes':len(b),'SHA256':hashlib.sha256(b).hexdigest(),'reason':'Restore confirmed hosted response mismatch; source image unchanged' if rel.endswith('.webp') else 'Corrected privacy copy or coherent import/version reference'})
(out/'redeploy-manifest.json').write_text(json.dumps({'version':'t8-20261207','state':'UNUPLOADED working revision, no new commit','files':manifest},indent=2)+'\n',encoding='utf-8')
before=json.loads((out/'before-state.json').read_text())
assert all(hashlib.sha256((root/p).read_bytes()).hexdigest()==v for p,v in before['previousEvidenceHashes'].items())
r={'id':'T-74','result':'PASS','changedLocaleKeys':['sections.privacy.copy'],'EnglishFallbackAndInventoryMatch':True,'versionReferences':5,'syntax':syntax,'oldT8EvidencePreserved':True,'uploadFiles':8,'limitations':'New working revision only; not uploaded or accepted on public host.'}
(out/'source-results.json').write_text(json.dumps(r,indent=2)+'\n',encoding='utf-8');print(json.dumps(r))
