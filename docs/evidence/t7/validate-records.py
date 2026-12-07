"""Focused T7 source/record integrity; no website suite or screenshots."""
from pathlib import Path
import csv
import hashlib
import io
import json
import subprocess
import sys
from datetime import datetime, timezone
from lxml import html

root = Path.cwd()
out = root / 'docs/evidence/t7/integrity.json'
assert not out.exists(), 'Refusing to overwrite saved integrity evidence'
def git(*args):
    return subprocess.check_output(['git', *args]).decode('utf-8').replace('\r\n', '\n')
def text(p):
    return Path(p).read_text(encoding='utf-8').replace('\r\n', '\n')
def digest(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()
baseline = '2033909da76e27c00f2de7e02cbbf6ac7b22ba44'
assert git('rev-parse', 'HEAD').strip() == baseline
assert not git('diff', '--cached', '--name-only').strip()
allowed = {'AGENTS.md', 'README.md', 'docs/05_ai_review.md', 'docs/04_testing.md', 'docs/tests.csv',
           'src/index.html', 'src/assets/styles.css', 'src/assets/main.js', 'src/assets/localization.js'}
changed = set(git('diff', '--name-only').splitlines())
assert changed == allowed, (changed, allowed)
untracked = git('ls-files', '--others', '--exclude-standard').splitlines()
assert untracked and all(p.startswith('docs/evidence/t7/') for p in untracked), untracked
old_csv = git('show', 'HEAD:docs/tests.csv')
new_csv = text('docs/tests.csv')
assert new_csv.startswith(old_csv), 'Earlier CSV text changed'
old_rows = list(csv.DictReader(io.StringIO(old_csv)))
rows = list(csv.DictReader(io.StringIO(new_csv)))
assert len(old_rows) == 45 and len(rows) == 58 and rows[:45] == old_rows
header = 'test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix'
assert new_csv.splitlines()[0] == header
assert all(len(r) == 10 and None not in r and r['result'] in ('PASS', 'FAIL') for r in rows)
assert sum(r['result'] == 'PASS' for r in rows) == 49
assert sum(r['result'] == 'FAIL' for r in rows) == 9
latest = {r['test_id']: r for r in rows}
assert len(latest) == 45 and all(r['result'] == 'PASS' for r in latest.values())
ac = {r['id'] for r in csv.DictReader(io.StringIO(text('docs/requirements.csv'))) if r['type'] == 'AC'}
assert len(ac) == 20 and ac <= {r['ac_id'] for r in rows}
for r in rows:
    assert not r['ac_id'] or r['ac_id'] in ac
    for p in r['evidence'].split('; '):
        assert Path(p.split('#')[0]).is_file(), p
before = json.loads(text('docs/evidence/t7/before.json'))
final_focus = json.loads(text('docs/evidence/t7/after-run-02.json'))
final_load = json.loads(text('docs/evidence/t7/after-run-03.json'))
intermediate = json.loads(text('docs/evidence/t7/after-run-01.json'))
motion = json.loads(text('docs/evidence/t7/reused-t6/affected-results.json'))
assert before['failed'] == 2
assert intermediate['failed'] == 2 and intermediate['passed'] == 3
assert final_focus['failed'] == final_load['failed'] == motion['failed'] == 0
assert motion['nativeSmoothScrollingExplicitlyEnabled']
for report in (before, intermediate, final_focus, final_load):
    assert report['baseline'] == baseline and report['imageHashes'] == before['imageHashes']
    for p, value in report['sourceHashes'].items():
        if report in (final_focus, final_load):
            assert digest(root / 'src' / p) == value, p
for p, value in before['imageHashes'].items():
    assert digest(root / 'src/assets/images' / p) == value
checkout_forms = {}
for p, value in before['sourceHashes'].items():
    blob = subprocess.check_output(['git', 'show', 'HEAD:src/'+p])
    forms = {'Git blob':hashlib.sha256(blob).hexdigest(),
             'CRLF checkout':hashlib.sha256(blob.replace(b'\r\n',b'\n').replace(b'\n',b'\r\n')).hexdigest()}
    matches = [label for label, hashed in forms.items() if hashed == value]
    assert matches, ('Before source differed beyond checkout line endings', p)
    checkout_forms[p] = matches

# The three touched HTML/JS files contain only approved sizes/version edits.
for p in ['src/index.html', 'src/assets/main.js', 'src/assets/localization.js']:
    restored = text(p).replace('t7-20261207', 't6-20261207')
    if p.endswith('index.html'):
        restored = restored.replace('sizes="(max-width: 767px) 84px, (max-width: 1199px) 104px, 116px"',
                                    'sizes="(max-width: 767px) 100vw, 480px"')
    assert restored == git('show', 'HEAD:'+p), p
css = text('src/assets/styles.css')
addition = '/* Keep native keyboard focus clear of the measured sticky header; anchors retain one inset. */\nmain :is(a, button, summary) { scroll-margin-top: var(--header-offset); scroll-margin-bottom: 12px; }\n'
assert css.replace(addition, '') == git('show', 'HEAD:src/assets/styles.css')
assert 'scroll-padding' not in css
tree = html.fromstring(text('src/index.html'))
assert len(tree.xpath('//section[@data-section]')) == 8
assert len(tree.xpath('//*[@data-course-id]')) == 20
assert len(tree.xpath('//details[@data-category]')) == 6
guitar = tree.xpath('//img[contains(@src,"guitar-")]')[0]
assert guitar.get('sizes') == '(max-width: 767px) 84px, (max-width: 1199px) 104px, 116px'
runtime_refs = ''.join(text(p) for p in ['src/index.html', 'src/assets/main.js', 'src/assets/localization.js'])
assert runtime_refs.count('?v=t7-20261207') == 5 and '?v=t6-' not in runtime_refs

# The selected T6 checks preserve their bodies; only header and query versions changed.
old_script = text('docs/evidence/t6/focused-check.cjs')
adapted = text('docs/evidence/t7/affected-t6-check.cjs')
assert old_script[old_script.index('const {chromium}'):].replace('t6-20261207','t7-20261207') == adapted[adapted.index('const {chromium}'):]
node = Path.home()/'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
syntax = []
for p in ['src/assets/main.js','src/assets/navigation.js','src/assets/localization.js','src/content/translations.js',
          'docs/evidence/t7/focused-check.cjs','docs/evidence/t7/affected-t6-check.cjs']:
    proc = subprocess.run([str(node), '--check', p], capture_output=True, text=True)
    syntax.append({'file':p,'exit':proc.returncode,'output':proc.stdout+proc.stderr})
    assert proc.returncode == 0, syntax[-1]
review = text('docs/05_ai_review.md')
for item in ['F-01','F-02','F-03','R-01','R-02','R-03','R-04','R-05','nine substantive','AC-18']:
    assert item in review, item
table = [line for line in review.splitlines() if line.startswith('| R-')]
assert len(table) == 5
assert sum('| accepted |' in line for line in table) == 3
assert sum('| corrected |' in line for line in table) == 1
assert sum('| rejected |' in line for line in table) == 1
assert '| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |' in review
assert 'observing no sticky-header overlap' in review and 'does not claim the student reproduced' in review
for p in ['docs/04_testing.md','README.md','AGENTS.md']:
    s=text(p)
    assert 'Task #07' in s and 'AC-18' in s and 'pending' in s.lower()
diff = subprocess.run(['git','diff','--check'],capture_output=True,text=True)
assert diff.returncode == 0, diff.stdout+diff.stderr
keyboard = next(r for r in final_focus['results'] if r['test_id']=='T-42')['actual']
assert len(keyboard) == 18
observations = sum(d['inspected'] for c in keyboard for d in c['directions'])
assert observations == 924 and all(not d['failures'] for c in keyboard for d in c['directions'])
result = {'date':datetime.now(timezone.utc).isoformat(),'timezone':'Asia/Qyzylorda','result':'PASS',
 'baseline':baseline,'headAndIndexUnchanged':True,'trackedChangedPaths':sorted(changed),'newPaths':untracked,
 'earlierCSVTextAnd45RowsPreserved':True,'csvRows':58,'distinctTests':45,'passRows':49,'retainedFailRows':9,'latestPass':45,
 'all20ACReferenced':True,'hostedAC18':'PENDING','beforeMatchesBaselineWithRecognizedCheckoutLineEndings':checkout_forms,
 'finalSourceMatchesExecutedResults':True,'allEightImageHashesUnchanged':True,
 'AIExchangesAndHistoricalEvidenceUnchangedInGit':True,'runtimeVersionReferences':5,
 'minimalSourceDiffVerified':True,'keyboardCases':18,'directionalTraversals':36,'focusedControlObservations':observations,
 'syntaxChecks':syntax,'diffCheckExit':diff.returncode,
 'limits':'Focused local Chrome checks only; no student retest of correction, screenshots, hosted verification, full-suite run, Word/AI exchange edit or release action.'}
out.write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'result':'PASS','rows':58,'distinctTests':45,'latestPass':45,'syntaxChecks':len(syntax),'diffCheckExit':0}))
