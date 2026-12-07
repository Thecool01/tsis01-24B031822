# Task #07 focused validation

7 December 2026, Asia/Qyzylorda (UTC+5). Baseline commit2033909da76e27c00f2de7e02cbbf6ac7b22ba44; all corrections are uncommitted working changes. Existing Chrome158.0.8127.108/headless, Playwright1.62.1, Node24.22.3, Python3.12.16, Windows. No installation, screenshot, full-suite rerun or external/hosted request. These are agent checks, not an independent student retest.

## Observation provenance

Student: followed the recommended keyboard procedure and observed no header overlap. No browser/viewport/settings recording supplied; do not attribute agent reproduction to the student. Agent: before changing source, reconfirmed original375×900/DPR1/English/reduced-motion conditions with local source route-served at the original synthetic origin. Menu → Contact → Tab twice to LinkedIn → Shift+Tab seven times focuses Databases. before.json records label18.27–40.77px under header8–78px and three failed hit tests, despite the3px outline. The discrepancy remains unresolved across environments; the minimal correction addresses the reproducible Chrome path.

## Saved actual runs and exits

| Command / operation | Exit and observed result |
| --- | --- |
| focused-check.cjs before docs/evidence/t7/before.json |1;T-41 overlap FAIL,T-45 slot-efficiency FAIL. Six actual width/DPR guitar cases saved. |
| focused-check.cjs after docs/evidence/t7/after-run-01.json |1;T-41/45/46 PASS,T-42/43 FAIL. Root scroll-padding source attempt passed original case but caused locale drift. T-42 was a harness false positive for the higher-layer skip link. |
| T7_ONLY_IDS=T-41,T-42,T-43; focused-check.cjs after docs/evidence/t7/after-run-02.json |0;three PASS on final scoped CSS. Eighteen keyboard cases,36 directional traversals,924 focus observations;all eight anchors and locale/menu/history checks. |
| T7_ONLY_IDS=T-46; focused-check.cjs after docs/evidence/t7/after-run-03.json |0;final-source performance/guitar/normal-runtime checks PASS at three widths × DPR1/2. |
| T6_ONLY_IDS=T-23,T-24;T6_ENABLE_SMOOTH=1; affected-t6-check.cjs |0;two affected T6 cases PASS;fresh reused-t6/affected-results.json. No other T6 case executed. |
| python -X utf8 docs/evidence/t7/validate-records.py | Result,syntax exits and git diff integrity recorded in integrity.json;no website rerun. |

No failed execution was overwritten. The first source attempt is identified by its saved source hashes; it was removed after the recorded language-position regression. The final main-content-only margins retain the original section/main anchor clearance. Geometric header intersection is recorded separately from occlusion; three actual point hit tests prevent the skip link's intentional higher layer being called hidden. Normal keyboard controls must remain in the viewport with successful hit tests and visible outlines. The original closed-menu reproduction supplements the broader menu-open matrix;desktop has no disclosure menu.

## Final focused scope and measurements

- T-41/AC-16: original closed-menu procedure PASS after correction.
- T-42/AC-16:375/768/1440 × EN/RU/KK × collapsed/expanded categories;18 cases,each forward and reverse. All924 focus observations pass actual visibility/header/outline checks. Menu open at375/768 includes all navigation controls and larger header;original375 closed state tested byT-41.
- T-43/AC-09: eight anchor headings visible at all three widths;RU/KK/EN current-section/focus restoration and open category retained;Escape returns menu focus;Back/Forward fragments pass. No navigation/localization/history logic changed.
- T-45/AC-19: final sizes84/104/116px selects unchanged guitar-480.webp atDPR1/2;38540bytes instead of108930bytes atDPR2. Existing480physical pixels exceed maximum232px requirement;rendered dimensions and encoding unchanged. Final T-46 independently reconfirms all six selections.
- T-23: selected existing smooth/focus/locale/history case PASS with explicit --enable-smooth-scrolling. Historical default-headless native interpolation limitation is retained;no universal native rendering claim.
- T-24: selected existing reduced-motion load/live-change,immediate navigation,transitions and missing-animation-API fallback case PASS. No normal-motion settings were forced on users.

| Width | DPR | Initial requests / decoded bytes | After all images |
| --- | --- | --- | --- |
|375|1|8 /142881|10 /219983|
|768|1|9 /181421|10 /219983|
|1440|1|10 /219983|10 /219983|
|375|2|8 /206923|10 /390677|
|768|2|9 /245463|10 /390677|
|1440|2|10 /390677|10 /390677|

Fresh contexts,no-store loopback HTTP;decodedBodySize includes document/resources. Budgets remain<=10first-party requests and<=1048576decoded bytes. No overflow or captured normal-load page/console/request errors in final performance cases. Source changes add226authored bytes versus T6;higher-DPR total includes larger candidates for other images. Hosted resources,network timing,real devices and subjective student image-quality acceptance are not measured.

## Reproduce without overwriting evidence

From repository root,PowerShell,existing bundled tools only:

```powershell
$tsisRuntime = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies'
$env:NODE_PATH = "$tsisRuntime/node/node_modules"
$env:BROWSER_EXECUTABLE = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
# The script owns its loopback server; a NEW results path is mandatory.
& "$tsisRuntime/node/bin/node.exe" docs/evidence/t7/focused-check.cjs after (Join-Path $env:TEMP ('tsis07-' + [guid]::NewGuid().ToString() + '.json'))
# Optional selection: $env:T7_ONLY_IDS = 'T-41,T-42,T-43'
```

before.json is the genuine baseline execution. Running before on corrected files does not recover the old source;do not relabel a new run as baseline. Both scripts are local tools,not website runtime dependencies. focused-check.cjs records source/image hashes and refuses to overwrite its output. It intentionally exits1when an assertion fails.

For only the affected T6 cases,start the normal preview separately:

```powershell
& "$tsisRuntime/python/python.exe" -m http.server 8077 --bind 127.0.0.1 --directory src
# Another shell,with tsisRuntime and NODE_PATH defined:
$env:PREVIEW_URL = 'http://127.0.0.1:8077/'
$env:T6_OUTPUT_DIR = Join-Path $env:TEMP ('tsis07-motion-' + [guid]::NewGuid().ToString())
$env:T6_RESULTS_FILE = 'affected-results.json'
$env:T6_ONLY_IDS = 'T-23,T-24'
$env:T6_ENABLE_SMOOTH = '1'
& "$tsisRuntime/node/bin/node.exe" docs/evidence/t7/affected-t6-check.cjs
```

The saved affected-t6-check.cjs is an exact T6 script copy apart from its explanatory header and t7 query strings;the validator checks body equality after those substitutions. Separate selection/output variables prevent accidental full-suite executions and historical evidence writes. Clear environment selectors before unrelated runs.

## Source and record integrity

validate-records.py reopens JSON/CSV,checks original45CSV rows/text unchanged,all20AC references and evidence paths,58total rows/49PASS/9retainedFAIL,45distinct/latest45PASS;current source hashes match final executed runs. It verifies minimal source diffs,five coherent version references,eight unchanged image hashes,HTML sections/course/disclosure counts,three accepted/one corrected/one rejected decision rows and documented student discrepancy. Four runtime JS files and both T7 scripts receive node --check;git diff --check and changed/new file allowlist,unchanged HEAD/index protect requirements,all earlier evidence and AI files. No Word file is inspected or edited. Recognized Git/CRLF checkout line endings are distinguished from substantive baseline changes.

AC-18/hosted HTTPS remains PENDING until Task #08;AC-15 retains supplied T6 manual evidence. Nine existing substantive exchanges cover six stages;empty #01 unchanged/excluded. Full accessibility/security,fluent translations,wider engines/devices/zoom/screen readers,external-profile availability and hosted behavior remain unverified. Historical SVG limitation and security/recovery scope remain. No commit,push,tag,deploy,Task #08,Word or AI-exchange work. Stop for student review.
