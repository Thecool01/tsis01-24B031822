"""Read-only Task #04 refinement checks; no formal acceptance or security certification."""
from pathlib import Path
import json,re,runpy,struct,subprocess,sys
from lxml import html,etree
repo=Path(__file__).resolve().parents[3]
runpy.run_path(str(repo/'docs/evidence/t4-source-check.py'),run_name='__main__')
source=(repo/'src/content/translations.js').read_text(encoding='utf-8')
data=json.loads(source.split('export const translations = ',1)[1].strip().removesuffix(';'))
root=html.fromstring((repo/'src/index.html').read_text(encoding='utf-8'))
groups=root.xpath('//details[@data-category]');assert len(groups)==6
for i,(group,count) in enumerate(zip(groups,[6,1,4,4,3,2]),1):
 assert group.get('data-category')=='g'+str(i) and group.get('open') is None and group.get('name') is None
 summary=group.find('summary');courses=group.find('ul');assert summary is not None and courses is not None
 assert summary.get('aria-controls')==courses.get('id') and len(courses)==count
 assert len(summary.xpath('.//*[@data-i18n]'))==2
 assert not courses.xpath('.//*[@hidden or @aria-hidden="true"]')
assert root.xpath('//*[@class="subject-actions"]')[0].get('hidden') is not None
for locale in data:
 assert all(data[locale]['controls'][k] for k in ['expandAll','collapseAll','subjectsHint','categoryCounts'])
 assert len(data[locale]['controls']['categoryCounts'])==6
ignore=(repo/'.gitignore').read_text(encoding='utf-8');assert '/personal-photos/' in ignore.splitlines()
assert all(line==line.rstrip() for line in ignore.splitlines())
photo=subprocess.run(['git','check-ignore','--no-index','personal-photos/not-created.jpg'],capture_output=True,text=True)
public=subprocess.run(['git','check-ignore','--no-index','src/assets/images/future-approved.jpg'],capture_output=True,text=True)
assert photo.returncode==0 and public.returncode==1
css=(repo/'src/assets/styles.css').read_text(encoding='utf-8')
assert 'line-clamp' not in css and 'text-overflow' not in css and 'grid-auto-flow' not in css
variables=dict(re.findall(r'--([a-z-]+):\s*(#[0-9a-fA-F]{6});',css))
def luminance(color):
 values=[int(color[i:i+2],16)/255 for i in [1,3,5]]
 values=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in values]
 return sum(a*b for a,b in zip(values,[.2126,.7152,.0722]))
def contrast(a,b):
 x,y=sorted([luminance(a),luminance(b)]);return (y+.05)/(x+.05)
pairs=[(variables[a],variables[b]) for a,b in [('text','page'),('text','card'),('muted','card'),('accent','card'),('accent','page'),('page','accent')]]+[(variables['text'],'#362747'),(variables['muted'],'#191126')]
ratios=[{'foreground':a,'background':b,'ratio':round(contrast(a,b),2)} for a,b in pairs];assert all(p['ratio']>=4.5 for p in ratios)
expected=[c for group in data['en']['sections']['subjects']['groups'].values() for c in group['courses'].values()]
ns={'s':'http://www.w3.org/2000/svg'};dimensions={}
for name in ['desktop','mobile']:
 path=repo/'docs/diagrams'/('wireframe-'+name);svg=etree.parse(str(path.with_suffix('.svg')));r=svg.getroot()
 assert [g.get('data-section') for g in svg.xpath('//*[@data-section]')]==['intro','education','subjects','activities','projects','plans','contact','privacy']
 assert len(svg.xpath('//*[@data-category]'))==6 and len(svg.xpath('//*[@data-target]'))==8
 assert len(svg.xpath('//*[@data-testid="lang-kk" or @data-testid="lang-ru" or @data-testid="lang-en"]'))==3
 metadata=json.loads(svg.xpath('//s:metadata',namespaces=ns)[0].text);assert metadata['courses']==expected
 assert metadata['skills']==data['en']['sections']['projects']['skills'] and metadata['foundations']==data['en']['sections']['projects']['foundations']
 assert not svg.xpath('//s:script|//s:image|//s:foreignObject',namespaces=ns)
 b=path.with_suffix('.png').read_bytes();assert b[:8]==b'\x89PNG\r\n\x1a\n';wh=struct.unpack('>II',b[16:24]);assert wh==(int(r.get('width')),int(r.get('height')));dimensions[name]=wh
print(json.dumps({'result':'PASS','python':sys.version.split()[0],'native_categories':6,'course_counts':[6,1,4,4,3,2],'all20_records_and_both10_item_lists_preserved':True,'localized_new_labels':True,'photo_ignore_check_exit':photo.returncode,'public_image_not_ignored_exit':public.returncode,'opaque_text_pairs':ratios,'wireframes':dimensions,'limits':'Intended opaque pairs only; browser/native/screen-reader and comprehensive acceptance are distinct.'},indent=2))
