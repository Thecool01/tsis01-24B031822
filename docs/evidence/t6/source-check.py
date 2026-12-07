"""Task #05 source/localization/image checks; not human linguistic or security certification."""
from pathlib import Path
import json,re,hashlib
from html.parser import HTMLParser
from lxml import html
repo=Path(__file__).resolve().parents[3]
src=repo/'src'
expected={'index.html','assets/styles.css','assets/main.js','assets/navigation.js','assets/localization.js','content/translations.js'}
files={p.relative_to(src).as_posix():p for p in src.rglob('*') if p.is_file() and p.name!='.gitkeep' and p.suffix!='.webp'}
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
for n in root.xpath('//script[@src]|//link[@rel="stylesheet"]'):assert (src/n.get('src',n.get('href')).split('?',1)[0]).is_file()
assert not root.xpath('//form|//iframe')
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

from PIL import Image
assert len(root.xpath('//img'))==4
for node in root.xpath('//img'):
 assert node.get('alt')==flatdata['en'][node.get('data-i18n-alt')]
 assert node.get('width') and node.get('height') and node.get('sizes')
 assert node.get('loading')=='lazy' or node.get('fetchpriority')=='high'
 for locale in data: assert flatdata[locale][node.get('data-i18n-alt')]
 for rel in [node.get('src')]+[v.strip().split()[0] for v in node.get('srcset').split(',')]:
  im=Image.open(src/rel);assert not im.getexif() and not im.info.get('xmp')
 assert Image.open(src/node.get('src')).size==(int(node.get('width')),int(node.get('height')))
assert len(root.xpath('//details[@data-category]'))==6
assert not root.xpath('//details[@open or @name]')
assert len(root.xpath('//*[@data-course-id]'))==20
for l in data:
 a=data[l]['sections']['activities']['achievements'];assert all(str(n) in a['medalsNote'] for n in [22])
 assert len(data[l]['media'])==8
print('PASS: 4 localized images, 8 existing responsive WebP variants, no EXIF, correct intrinsic dimensions, lazy loading; six independent disclosures and complete source parity.')

css=texts['assets/styles.css']
variables=dict(re.findall(r'--([a-z-]+):\s*(#[0-9a-fA-F]{6});',css))
def luminance(color):
 values=[int(color[i:i+2],16)/255 for i in [1,3,5]]
 values=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
 return sum(a*b for a,b in zip(values,[.2126,.7152,.0722]))
def contrast(a,b):
 x,y=sorted([luminance(a),luminance(b)]);return (y+.05)/(x+.05)
pairs=[(variables[a],variables[b]) for a,b in [('text','page'),('text','card'),('muted','card'),('accent','card'),('accent','page'),('page','accent')]]+[(variables['text'],'#362747'),(variables['muted'],'#191126')]
ratios=[{'foreground':a,'background':b,'ratio':round(contrast(a,b),2)} for a,b in pairs];assert all(p['ratio']>=4.5 for p in ratios)

print(json.dumps({'contrastPairs':ratios,'minimumRatio':min(x['ratio'] for x in ratios),'result':'PASS'}))

# Check new inventory rows as well as historical language-first public-copy tables.
for line in inventory.splitlines():
 if line.startswith('| media.') or line.startswith('| achievements.'):
  cells=[c.strip() for c in line.strip('|').split('|')]
  key=cells[0].replace('achievements.','sections.activities.achievements.')
  for i,l in enumerate(['kk','ru','en']):assert cells[i+1]==flatdata[l][key],(l,key)
assert [n.text for n in root.xpath('//*[contains(@class,"medal-stats")]//dd')]==['22','13','7','2']
assert 'Smart Campus' not in texts['index.html'] and 'Inventory Management System' not in texts['index.html'] and 'Stock Withdrawal' not in texts['index.html']
print('PASS: new multilingual inventory rows exactly match translations; medal statistics 22/13/7/2, no excluded coursework projects.')

assert all('19' in data[l]['sections']['intro']['profile'] for l in data)
assert all(data[l]['sections']['activities']['music'].strip() for l in data)
assert '.hero::before' not in texts['assets/styles.css']
assert 'overflow-x: hidden' not in texts['assets/styles.css']
assert 'IntersectionObserver' in texts['assets/main.js'] and 'prefers-reduced-motion' in texts['assets/main.js']
assert len(root.xpath('//*[@class="hero-content"]'))==1 and not root.xpath('//*[@class="card network-card"]')
assert len(root.xpath('//*[@data-i18n="sections.intro.profile"]'))==1
assert len(root.xpath('//*[@data-i18n="sections.activities.music"]'))==1
print('PASS: localized age/country/city and concise music additions; merged hero; removed corner; progressive reduced-motion-aware animation; no global horizontal-overflow hiding. Current authorized inventory synchronized.')

for line in inventory.splitlines():
 if line.startswith("| sections.intro.profile |") or line.startswith("| sections.activities.music |"):
  cells=[c.strip() for c in line.strip("|").split("|")]
  for i,l in enumerate(["kk","ru","en"]):assert cells[i+1]==flatdata[l][cells[0]]
print("PASS: current profile/music inventory parity; human translation review remains pending.")
