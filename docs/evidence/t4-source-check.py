"""Read-only Task #04 source smoke check; not formal acceptance or a security audit."""
from pathlib import Path
import json,re,hashlib
from html.parser import HTMLParser
from lxml import html
repo=Path(__file__).resolve().parents[2]
src=repo/'src'
expected={'index.html','assets/styles.css','assets/main.js','assets/navigation.js','assets/localization.js','content/translations.js'}
files={p.relative_to(src).as_posix():p for p in src.rglob('*') if p.is_file() and p.name!='.gitkeep'}
assert set(files)==expected
texts={k:p.read_text(encoding='utf-8',errors='strict') for k,p in files.items()}
raw=texts['content/translations.js'];data=json.loads(raw[raw.index('export const translations = ')+len('export const translations = '):].rstrip().removesuffix(';'))
def flat(value,prefix=''):
 out={}
 for key,child in value.items():
  path=f'{prefix}.{key}' if prefix else key
  if isinstance(child,dict):out.update(flat(child,path))
  else:assert isinstance(child,str) and child.strip();out[path]=child
 return out
flatdata={l:flat(d) for l,d in data.items()};assert set(data)=={'kk','ru','en'}
assert set(flatdata['kk'])==set(flatdata['ru'])==set(flatdata['en'])
inventory=(repo/'docs/02_content_privacy.md').read_text(encoding='utf-8')
ids=re.findall(r'^\| `([^`]+)` \| \*\*',inventory,re.M)
assert len(ids)==20
for li,locale in enumerate(['kk','ru','en']):
 courses=[c for g in data[locale]['sections']['subjects']['groups'].values() for c in g['courses'].values()]
 assert [c['id'] for c in courses]==ids
 for line in inventory.splitlines():
  if not line.startswith('| `') or '**' not in line:continue
  cells=[c.strip() for c in line.strip('|').split('|')];m=re.fullmatch(r'\*\*(.*?)\.\*\* (.*)',cells[li+1]);assert m
  c=next(c for c in courses if c['id']==cells[0].strip('`'))
  assert (c['title'],c['description'])==(m[1],m[2])
 for prefix,name,col in [('SK-','skills',li+2),('AK-','foundations',li+1)]:
  rows=[[c.strip() for c in line.strip('|').split('|')] for line in inventory.splitlines() if line.startswith('| '+prefix)]
  assert len(rows)==10
  assert data[locale]['sections']['projects'][name]=={r[0]:r[col] for r in rows}
 # Every full inventory public-copy row is preserved, not regenerated from title-based guesses.
 for line in inventory.splitlines():
  if line.startswith('| '+locale+' |'):
   for cell in [c.strip() for c in line.strip('|').split('|')][1:]:assert cell in flatdata[locale].values(),(locale,cell)
class Structure(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.stack=[]
 def handle_starttag(self,tag,attrs):
  assert not any(k.startswith('on') for k,v in attrs)
  if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}:self.stack.append(tag)
 def handle_endtag(self,tag):assert self.stack and self.stack.pop()==tag,tag
 def handle_startendtag(self,tag,attrs):pass
p=Structure();p.feed(texts['index.html']);assert not p.stack
root=html.fromstring(texts['index.html']);sections=['intro','education','subjects','activities','projects','plans','contact','privacy']
assert root.get('lang')=='en'
assert [n.get('data-section') for n in root.xpath('//*[@data-section]')]==sections
assert len(root.xpath('//h1'))==1 and root.xpath('(//main//*[self::h1 or self::h2])[1]')[0].tag=='h1'
for locale in data:assert len(root.xpath(f'//*[@data-testid="lang-{locale}"]'))==1
assert len(root.xpath('//*[@data-testid="menu"]'))==1
for node in root.xpath('//*[@data-i18n]'):assert node.text_content()==flatdata['en'][node.get('data-i18n')]
for node in root.xpath('//*[@data-i18n-aria]'):assert node.get('aria-label')==flatdata['en'][node.get('data-i18n-aria')]
assert root.xpath('//title')[0].text==data['en']['meta']['page-title']
assert root.xpath('//meta[@name="description"]')[0].get('content')==data['en']['meta']['page-description']
ids_html=[n.get('id') for n in root.xpath('//*[@id]')];assert len(ids_html)==len(set(ids_html))
links=[n.get('href') for n in root.xpath('//a')]
assert {s for s in links if s.startswith('https://')}=={'https://github.com/Thecool01','https://www.linkedin.com/in/nikolay-ishutin-0b9185296/'}
for target in [s[1:] for s in links if s.startswith('#')]:assert target in ids_html
for n in root.xpath('//script[@src]|//link[@rel="stylesheet"]'):assert (src/n.get('src',n.get('href'))).is_file()
assert not root.xpath('//form|//iframe|//img')
for name,text in texts.items():
 assert not re.search(r'\b(innerHTML|outerHTML|insertAdjacentHTML|eval|localStorage|sessionStorage|indexedDB)\b',text),name
 assert not re.search(r'TODO|coming soon|placeholder|api[_-]?key|password\s*=',text,re.I),name
 assert not re.search(r'@import|https?://',text) or name=='index.html',name
size=sum(p.stat().st_size for p in files.values());assert size<=1048576
manifest=json.loads((repo/'docs/evidence/t4-first-output/manifest.json').read_text())
for rel,h in manifest['source_files'].items():assert hashlib.sha256((repo/'docs/evidence/t4-first-output/src'/rel).read_bytes()).hexdigest()==h
print(f'PASS: six UTF-8 files, {size} authored bytes; 3 matching locale schemas; 20 exact course IDs/titles/summaries per locale; 10 skills + 10 foundations; every public-copy row preserved.')
print('PASS: balanced generated HTML, one leading h1, 8 stable sections, required controls, unique IDs, complete default-English text/metadata, local asset paths, approved links, limited privacy/dependency pattern review; immutable first-output hashes match.')
print('LIMITS: structural/pattern smoke checks, not HTML certification, comprehensive security, fluent translation review or formal acceptance.')
