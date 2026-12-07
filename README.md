# TSIS #01 personal website

## Student

An original portfolio for Nikolay Ishutin, a student-reported third-year Information Systems student at KBTU interested in system administration, computer networking and software development. Public facts and all 20 course identifiers/titles/summaries come from `docs/02_content_privacy.md`; self-reported skills remain separate from academic foundations. No employment, professional qualifications, project implementation, proficiency percentages or unconfirmed medal counts are inferred.

## Links

- Local preview: http://127.0.0.1:8000/ (loopback development only).
- Public website: [Nikolay Ishutin portfolio](https://nikolay-ishutin.infy.click/) — opened and exercised in the in-app browser on 7 December 2026; complete hosted acceptance remains pending.
- Contact: approved GitHub and LinkedIn HTTPS destinations verified; LinkedIn authenticated Firefox access passed manually, while unauthenticated visibility requires platform sign-in. Historical automated HTTP999 is recorded separately.
- Public repository visibility/URL and Codex shareable vibe-project URL: not independently verified; the appropriate unavailable sharing-link submission value still needs teacher clarification.
- Hosting: mandatory free InfinityFree subdomain, uploaded by the student through File Manager from `127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06`; this is distinct from the future final submission commit and `v1.0` tag.

## Scope

**Current status: Task #08 hosted engineering acceptance is PASS (AC-18); ready for separately authorized final documentation/reflection. Final submission and release actions remain pending. Task #07 engineering and Phase 2 were accepted/completed before this task. AC-15 retains supplied manual evidence; AC-18 remains PENDING within Task #08.** Task #04 implementation/refinement and documentation were provisionally accepted by the student. Task #03 design/documentation was accepted by the student; teacher checkpoint approval is not implied. The functionally accepted initial semantic portfolio is refined in six static files with the final Dark Bento Grid, violet palette and English default. It includes eight sections (Introduction, Education, Subjects, Activities, Projects, Plans, Contact, Privacy), 20 complete subjects per locale, ten reported skills and ten academic foundations, truthful NFC presentation participation, sporting/hobby copy and career intentions.

The compact refinement uses six independent native subject disclosures with localized counts and hints. All twenty complete subjects remain in the document; Enter/Space and ordinary summary activation reveal them without JavaScript. Optional Expand all/Collapse all controls appear after enhancement, synchronize disabled states and preserve open categories across locale changes. The rounded header has no global overflow clipping. Content-sized activity/skill/foundation cards reduce empty space; a shared type scale gives 64 px desktop hero, 28.8 px section headings and 16 px body/descriptions at 1440 px. The updated wireframes and ADR-05 in `docs/03_design.md` explain FR-03/AC-03 interpretation and the interaction trade-off without changing requirements.

The site supplies centralized kk/ru/en content, localized metadata and control labels, section-preserving language switching, desktop anchors, a mobile disclosure with Escape/focus handling, visible keyboard focus, fluid cards and reduced-motion CSS. Missing/invalid locale data retains a coherent language; failed initial locale loading leaves the complete English HTML and navigation usable. Authored code uses no runtime package, build system, backend, database, authentication, form collection, analytics, embeds, cookies or application persistence. Task #08 separately records InfinityFree's provider __test cookie and the pending public privacy-copy correction.

The unchanged T1/T2/T3 working documents contain historical proposal/review wording. This current scope follows the student's Task #05 authorization and accepted design; it does not rewrite those baselines. The requirements remain 10 FR, seven NFR, 17 US and 20 AC. Task #05 local multilingual/accessibility checks are recorded below; student review and deployed verification remain pending. Task #06 local formal regression/security/recovery checks are recorded; other-person manual and hosted checks remain pending. Content/UI translations require human review before release; smoke checks do not establish fluent translation quality, full accessibility or security.

## How to run

From the actual repository root, using an available Python 3 runtime:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory src
```

Open http://127.0.0.1:8000/. This argument sequence was verified with the existing bundled Python 3.12.16 executable. No build or dependency installation is needed. ES modules need HTTP serving: opening `index.html` through `file://` is not the supported interactive preview. Public hosting and public URLs/assets must use HTTPS.

If Python/Node are not on PATH, the desktop environment used existing bundled runtimes. Example PowerShell setup for this same bundle:

```powershell
$tsisRuntime = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies'
& "$tsisRuntime\python\python.exe" -m http.server 8000 --bind 127.0.0.1 --directory src
```

## Historical Task #04 validation commands and observed results

These scripts target the archived pre-photo T4 source. Use the Task #05 checks below for the current website.

Read-only source/content/HTML smoke check (requires the existing lxml installation):

```sh
python -X utf8 docs/evidence/t4-source-check.py
```

Current JavaScript syntax paths (the Task #08 focused run returned exit 0; historical checks below retain their original filenames):

```sh
node --check src/assets/main-t8.js
node --check src/assets/navigation.js
node --check src/assets/localization-t8.js
node --check src/content/translations-t8.js
```

For the browser smoke script, start the preview separately and use an **existing** Playwright installation and Chrome executable; do not let a command install anything. The recorded run used Playwright 1.62.1 and Chrome 158.0.8127.89. The default browser path is the existing Windows Chrome installation; override `BROWSER_EXECUTABLE` if needed.

```powershell
$env:NODE_PATH = "$tsisRuntime\node\node_modules"
$env:T4_OUTPUT_DIR = Join-Path $env:TEMP 'tsis04-smoke-recheck'
& "$tsisRuntime\node\bin\node.exe" docs/evidence/t4-smoke.cjs
```

Using a separate output directory preserves the recorded screenshots/results. The final source check and browser script returned exit 0. The browser run exercised all eight destinations and all three locales at 1440×1000, 768×1000 and 375×900; checked text/metadata/labels, selected locale, menu Escape/focus, current-section retention, no-script English, missing/invalid locale fallback and reduced-motion styling. Normal loads had no captured console/page errors or failed requests; 375 px had no horizontal overflow. Isolated missing-module cases intentionally abort a resource and are reported separately. Cookie and local/session storage state stayed empty in these contexts.

Each fresh context loaded six first-party resources and **90,458 decoded authored bytes**, matching the six-file byte sum and staying below the proposed 10-request/1 MiB budgets. Measurements cover this local initial load, not host-injected resources, timing on real networks or deployment. See `docs/evidence/t4-smoke-results.json`, `t4-implementation-review.md` and the source/screenshot evidence. These are T4 implementation smoke checks, not formal acceptance or entries in `docs/tests.csv`.

`git status --short`, `git diff --stat` and `git diff --check` are read-only review commands. The existing ignore rules are preserved; the newly authorized changes remove the known trailing whitespace and add `/personal-photos/`. Full `git diff --check` returned 0 after this correction. Word reports remain local/ignored; no stage/commit/push/tag/deployment is authorized.

## Historical Task #04 refinement checks and evidence

The original checks above were rerun unchanged into separate temporary output directories. Extended refinement checks:

```sh
python -X utf8 docs/evidence/t4-refinement/source-check.py
node docs/evidence/t4-refinement/browser-smoke.cjs
```

The second command uses the same existing `NODE_PATH` / `BROWSER_EXECUTABLE` setup. Set `REFINEMENT_OUTPUT_DIR` to a new temporary directory; without it the script makes a unique temporary output directory. It covers six keyboard disclosures and all twenty complete descriptions per locale/viewport, native browser accessibility expanded state, bulk actions, expanded-state retention, no-script access, normal-zoom typography, header containment, overflow, console/resources and budgets. Final source/extended-browser commands returned 0. No new packages are needed or installed.

New screenshots, request, commands, failed-harness explanation and validation notes are isolated in `docs/evidence/t4-refinement/`. All original prompt/snapshot/earlier evidence files remain unchanged. New desktop/mobile SVG/PNG wireframes show compact summaries and expanded/menu detail states; sitemap and UML are unchanged. The initial screenshot/harness records retain their historical results and sizes rather than being rewritten.

Private originals remain in ignored `/personal-photos/`, unchanged. Task #05 now implements four optimized image pairs under `src/assets/images/`; the current permission/omission register is in LICENSES and the content inventory. Later approved, rights-cleared and optimized public copies alone may go in `src/assets/images/`, with appropriate alt text and verified budgets. This phase supplies no image, rights approval or future filename.

## Repository map

```text
src/
  index.html                  complete English semantic fallback; eight anchors
  assets/styles.css           original responsive Bento presentation and focus
  assets/main-t8.js           independent navigation/bootstrap and locale load fallback
  assets/navigation.js        disclosure, fragments, focus and section/offset state
  assets/localization-t8.js   validated safe text/label/alt/metadata updates and rollback
  assets/images/              four approved photo subjects, two stripped WebP sizes each
  content/translations-t8.js  matching public kk/ru/en inventory and UI strings
README.md                     actual scope, verified commands and limitations
AGENTS.md                     current authorization, permanent workflow and conventions
LICENSES.md                   asset/tool provenance; no selected third-party runtime asset
docs/01_requirements.md        unchanged requirements/backlog baseline
docs/requirements.csv          stable FR/NFR/US/AC schema and IDs
docs/02_content_privacy.md     unchanged public content/privacy inventory
docs/03_design.md              unchanged accepted design and recorded SVG limitation
docs/diagrams/                accepted editable sources and final exports
docs/evidence/t4-initial-prompt.md   byte-exact original implementation request
docs/evidence/t4-first-output/      immutable first six-file source, date and hashes
docs/evidence/t4-*             genuine initial/final captures and implementation smoke evidence
ai/                           existing exchanges; unchanged in Phase 1
submission.json               preserved official keys; complete only when authorized
```

Preserve existing evidence from earlier tasks. Task #06 results now occupy `docs/04_testing.md` and `docs/tests.csv`; AI review, deployment/reflection/checkpoint and submission records remain for later authorized work. `course-materials/` and its private reference image stay local and must not be committed/published.

## Acceptance and development plan

This phase provides the first usable implementation and code/dependency inspection. Formal future tests must cover all 20 AC, at least 12 genuine executions, suitable automation, another manual tester, supported browsers, keyboard/contrast, long translated layouts, failures/privacy/security and the actual HTTPS host. No-form/no-auth applicability must be recorded honestly; clarify the assignment's forms-testing category with the teacher. Preserve at least six real engineering exchanges across the required stages and genuine teacher checkpoint feedback; do not invent missing records.

## Deployment and submission plan

After explicit approval, upload only the reviewed contents of `src/` to InfinityFree `htdocs`; no repository metadata, reports, evidence, university materials or credentials. No SPA rewrite/API/build service is needed. Verify actual HTTPS, relative paths, ES-module MIME types, links/assets, browser errors and all locales/viewports after upload. No deployment occurs in T4.

Keep the repository public through course end; commits, release tag `v1.0`, pushes and deployment require separate approval. The eventual package remains `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx` under `submission/`, plus the Forms response via MS Teams with completed `submission.json`, student details, URL and full 40-character release SHA. Only that SHA is graded. Guide deadline: **6 December 2026, 23:59 (UTC+5)**. No final PDFs/submission artifacts are generated here.

## Privacy and security rules

Publish only approved non-sensitive facts and permission-cleared assets. No passwords, tokens, test logins, hosting credentials, private photos/documents, certificate scans, grades, home address, phone/email, Instagram, scraped profile data, tracking or collection. Review the actual hosted privacy behavior before launch and inspect future staged content/history before an approved commit. All public platforms/URLs/assets must use HTTPS; loopback preview HTTP is local only.

Report only observed checks, actual AI prompts/responses, real screenshots and genuine teacher feedback. Never add assessment-specific hidden content or instructions intended to influence a grader. Phase 2 Word/AI documentation requires explicit approval. Current Task #08 filename-correction authorization supersedes historical scopes; Phase 2 documentation and final release actions require separate approval.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

## Task #05 — initial photo-integration verification (6 December 2026)

The student confirmed 22 combined swimming/Muay Thai medals: 13 gold, 7 silver, 2 bronze, including two personalized Muay Thai gold medals. Distribution by sport is unknown. NFC copy now describes grade-10 in-person scientific presentation and demonstration of practical everyday applications, without unsupported engineering or awards. No photograph of that demonstration exists. No university coursework project was added.

Student ownership or photographer publication permission was explicitly confirmed on 6 December 2026. Portrait, closed-certificate graduation crop, medals and guitar are represented by local 480/960 px WebP copies with metadata removed. Other identifiable faces are cropped out of the graduation copy; group graduation, swimming ceremony and classroom/certificate photos are omitted. Originals are never hosted. No unrestricted redistribution license or consent for other people is inferred.

Reproducible current checks, using the existing bundled Python/Node, Playwright and Chrome setup above:

```sh
python -X utf8 docs/evidence/t5/source-check.py
node docs/evidence/t5/browser-check.cjs
node docs/evidence/t5/characters-keyboard.cjs
```

Set `T5_OUTPUT_DIR` to a fresh temporary directory for the main browser script when rechecking, to preserve recorded screenshots/results. The character script also accepts that output variable. Do not run the asset preparation script unless explicitly regenerating the authorized derivatives. No install or build is needed.

All three commands returned exit 0. Evidence: `docs/evidence/t5/VALIDATION.md`, `browser-results.json`, `characters-keyboard-results.json`, `source-results.json`, `assets.json` and six genuine screenshots. Nine 375/768/1440 px × KK/RU/EN cases passed complete text/metadata/label/alt matching, keyboard/menu/accordion controls, native expanded state, preserved open categories/section, normal-size typography, no horizontal overflow, image geometry, semantic headings, reduced motion and normal-load console/resources checks. English no-JavaScript content and native disclosures passed at all three widths. Failure injection preserved readable English. Kazakh/Cyrillic glyph rendering was observed locally; fluent human translation review is pending.

| Width | Initial first-party requests | Initial decoded bytes | After visiting all sections |
| --- | --- | --- | --- |
| 1440 | 10 | 213,074 | 10 / 213,074 bytes |
| 768 | 9 | 174,512 | 10 / 213,074 bytes |
| 375 | 8 | 135,972 | 10 / 213,074 bytes |

Existing budgets stay 10 first-party requests and 1 MiB initial decoded assets. Native lazy loading may prefetch below-fold images; the desktop run loaded all four immediately. At these checked DPR=1 viewports only 480 px candidates were requested. Other devices may select 960 px candidates. Intended opaque text pairs measured 6.5:1–17.18:1. These local checks establish neither comprehensive WCAG/security certification, human translation/other-person approval, external profile availability nor successful deployment. Formal Task #06 testing and one-other-person/manual testing remain pending. No Word report, AI exchange, baseline or historical T4 evidence was modified.

## Task #05 — visual repair and content supplement (7 December 2026)

The supplied screenshot showed an overflowing portrait, very tall Education image, narrow medal column and unavailable localization. Fresh pre-repair files did not reproduce the full failure. A controlled mix of current markup with the old pre-photo stylesheet and initial translations reproduced it: 1821 px document width at a 1440 px viewport, 838.7 px hero and an 88.3 px-wide/1692.2 px-tall medal card. This supports a stale/mixed-asset explanation without claiming access to the student's browser cache. Coherent version queries now cover CSS and the entire module graph, preserving the original six authored file architecture and request budget.

The repaired hero combines text and a bounded portrait in one card; Education places a small graduation image alongside its text; explicit Activities grid areas keep hobbies, sports and full-width medal statistics balanced. Responsive image frames use proportional cover/contain fitting. The unwanted lower-right corner is removed. Existing photo files/permissions and safe links are unchanged.

Student-approved additional public facts are **age 19 as supplied on 7 December 2026, born in Kazakhstan, living in Kaskelen**. No birth year/date or precise address is inferred. A short music paragraph says music is an important hobby, often accompanies study/work, and preferences include rock/hip-hop and English-language music, selectively naming Twenty One Pilots and Linkin Park. All additions exist in KK/RU/EN and English HTML fallback. The unchanged base inventory remains in docs/02_content_privacy.md; this section and the current translations record the authorized additive supplement because that inventory was outside this refinement's allowed files. Human linguistic review remains pending.

One IntersectionObserver triggers a short, one-time Web Animations reveal without CSS-hidden content. Cards/images have a gentle hover glow/brightness change and existing links/buttons retain soft transitions. Native accordion height/content visibility interpolate together in supporting browsers; unsupported browsers toggle instantly. Reduced motion skips/cancels reveals and disables transitions, including the details-content pseudo-element. No runtime dependency, tracking or persistence was added.

Current checks and four new screenshots are in `docs/evidence/t5-refinement/`; see its VALIDATION.md for actual final results, measured performance, preserved failed attempts and limitations. Run its source/browser copies instead of altering the historical tests:

```sh
python -X utf8 docs/evidence/t5-refinement/source-check.py
node docs/evidence/t5-refinement/browser-check.cjs
node docs/evidence/t5-refinement/visual-check.cjs
node docs/evidence/t5-refinement/motion-check.cjs
```

Use the existing Python/Node, NODE_PATH and Chrome setup above; no install. Set a fresh `T5_OUTPUT_DIR` for regression outputs and a fresh `T5_REFINEMENT_OUTPUT_DIR` for visual/motion outputs to preserve recorded evidence. Word/AI exchanges, base inventory/requirements, diagram artifacts and all previous evidence remain unchanged. No Task #06 testing, teacher approval, deployment or release is implied.

Final 7 December refinement checks passed: nine width/locale cases, three English no-JavaScript widths, geometric and live reduced-motion checks; source/syntax and Git diff check exit 0. Final recorded load: **10 requests / 218,686 decoded bytes** at all three widths, below unchanged limits. Four new screenshots were visually reviewed; 129 protected files remain byte-exact. See `docs/evidence/t5-refinement/VALIDATION.md` for preserved failed attempts and the explicit fallback-only regression resume.

## Task #06 — current local candidate (7 December 2026)

Stronger760ms/28px reveals/short stagger,3px hover lift/glow and native smooth user navigation preserve reduced motion, focus/history and immediate native fallback. Birthplace is corrected to Kaskelen Kazakhstan/still resident; five supplied artists included; inventory synchronized. AC-08 missing explicit no-form/no-tracking/storage wording corrected in KK/RU/EN/English fallback. Same six authored files/eight photo variants; no redesign/runtime dependency. Coherent runtime query version:t6-20261207. Prior T5 notes above are historical for current copy/testing.

30distinct executed local tests/latest30PASS;35CSV rows retain five earlier failures. All20AC mapped,18 with scoped local evidence;AC-15 other-person andAC-18 hosted HTTPS remain pending. Chrome158.0.8127.108/Edge158.0.4370.61 each passed nine width/language cases and three no-JS widths. Both Chromium;Firefox/Safari untested. Initial/after-sections:DPR1,10requests/219757decoded bytes; limits10/1048576 unchanged. See docs/04_testing.md, docs/tests.csv and docs/evidence/t6/VALIDATION.md. Two screenshots only:desktop-final.png/mobile-final.png.

Use the existing bundled Python/Node/NODE_PATH setup above. Start `python -m http.server 8066 --bind 127.0.0.1 --directory src`; in another shell set PREVIEW_URL=http://127.0.0.1:8066/ and T6_OUTPUT_DIR to a fresh temporary directory. Run `python -X utf8 docs/evidence/t6/source-check.py`, `node docs/evidence/t6/browser-regression.cjs`, `node docs/evidence/t6/focused-check.cjs`, `python -X utf8 docs/evidence/t6/security-check.py`. BROWSER_EXECUTABLE selects existing Chrome or Edge. Focused T6_ONLY_IDS/T6_RESULTS_FILE select unfinished reruns;T6_ENABLE_SMOOTH=1 enables native Chrome smoothing for its isolated test. Default headless native scrolling jumps despite requesting smooth; flag-enabled interpolation/focus/history PASS is not universal platform rendering or student acceptance. No library added to force motion. Use a fresh output path to preserve evidence; exact Windows commands/limits are in VALIDATION.

Human motion/translation review, uncoached other-person feedback, hosted HTTPS/network/storage/performance and external profile availability remain pending. Local defined-pattern/history/metadata/recovery checks are scoped evidence, not comprehensive security or remote recovery. No Word/AI-exchange change, dependency install, commit/push/tag/deploy, Phase2 or Task#07.

## Task #06 final manual evidence and documentation status (2026-12-07)

This update supersedes historical pending-manual/motion/Firefox notes above. Participant A (other than the student) reported ten PASS results on Acer Nitro 5, Windows 10 22H2, Firefox 161.0.1. Education/projects/contact each passed within two activations; exact counts and viewport dimensions are unknown. Firefox is manually tested, not part of automated Chrome/Edge matrices. Original feedback: "Также нет анимации на сайте. Все такое же резкое." Translation: "The website still has no noticeable animations. Transitions remain abrupt." The student subsequently confirmed that Windows system settings restricted animations. After changing those settings, all website animations worked correctly. This is a student-reported environmental cause and successful real-world confirmation of reduced-motion behavior, not a source-code defect or a participant retest. No source correction was required; exact Windows option, measurement and viewport were not supplied.

All 30 automated cases and five historical failed attempts remain unchanged; ten supplied manual PASS records produce 45 execution rows (40 PASS, five historical FAIL), 40 distinct tests. AC-15 is PASS; AC-18/hosted HTTPS remain pending until Task #08. Human translation, full accessibility/security and broader compatibility remain unverified. No teacher approval, participant retest or extra screenshot is invented. Reports and Exchange #10 document original engineering work; this administrative prompt is not a separate AI exchange. See docs/04_testing.md for provenance and limits. Stop for student review.

## Task #07 — focused review decisions and corrections (7 December 2026)

Reviewed baseline: `2033909da76e27c00f2de7e02cbbf6ac7b22ba44`. The student reported no overlap in their manual keyboard check; the agent independently reconfirmed the original Chrome/headless 375×900 English reduced-motion case before changing source. This discrepancy is preserved, without claiming student reproduction or a student retest of the correction.

F-01 now gives main-content links/buttons/summaries measured sticky-header scroll clearance, retaining the original anchor inset and navigation/localization/history algorithms. F-03 changes only the guitar sizes hint to its actual 84/104/116px widths. No image asset or visible layout dimensions changed. Five stylesheet/module references advance together to `t7-20261207`. F-02 remains a missing-transcript limitation: nine substantive exchanges (#02–10), with the unchanged empty #01 excluded.

The student's historical decisions are recorded with reasons and verified exchange/commit/test references in docs/05_ai_review.md: R-01/02/03 accepted, R-04 corrected, R-05 rejected. Source changes and final checks await student review; this is not teacher acceptance or Phase 2 approval.

Focused final evidence: original overlap reproduction PASS after correction; 18 width/locale/category-state keyboard cases, 36 forward/reverse traversals and 924 focused-control observations; anchor/locale/menu/history checks PASS. Guitar selects the existing 480px image at DPR1/2. Local final initial loads vary from 8–10 requests; after all images, 10 requests /219983 decoded bytes at DPR1 and 10 /390677 at DPR2, within unchanged budgets. Only affected T6 smooth/reduced-motion cases were rerun, both PASS; smooth interpolation uses the explicitly enabled browser flag. Historical failures and an unsuccessful intermediate source attempt remain recorded.

Reproduce with existing bundled tools, no install: `node docs/evidence/t7/focused-check.cjs after <NEW-results.json>` (set NODE_PATH/BROWSER_EXECUTABLE as above). Optional T7_ONLY_IDS selects affected cases. The script starts/stops its own loopback server and captures no screenshots. Use only T-23,T-24 for the separate affected-t6-check.cjs copy with a fresh T6_OUTPUT_DIR/T6_RESULTS_FILE; see docs/evidence/t7/VALIDATION.md for exact commands, exits and limits. Existing evidence is never a rerun destination.

No Word reports, AI exchange files, requirements, historical evidence or image assets were changed. No full-suite rerun, dependency, screenshot, commit/push/tag/deploy or Task #08. AC-18/hosted verification, human translations, broader accessibility/security/device coverage and external-profile availability remain pending.

## Task #08 — public deployment verification (7 December 2026)

The student uploaded source commit `127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06` using InfinityFree File Manager. The public HTTPS site opened in the in-app browser;requested375/768/1440 × EN/RU/KK cases passed scoped navigation,localized copy/metadata/alt,native subject keyboard controls and horizontal containment. All eight destinations matched hash/focus;the hosted reverse-focus path was clear of the sticky header and Escape returned Menu focus. Console inspection captured no warnings/errors. Existing two student screenshots were reused;no new screenshots/local full suite/source changes.

Student Firefox161.0.1 evidence adds a valid covering ZeroSSL certificate,displayed200responses with no failed/HTTP/mixed-content requests or console errors,and **initial1870×499,DPR1:8Performance API entries/148559decoded bytes**,within unchanged budgets. Network9entries includes1dataURI;asset caching disabled is not proof of a fresh provider-cookie session. No all-lazy-image or other viewport/DPR inference. Student reports normal Education switching and animations with reduced motion disabled;the agent's tool-driven offset shift remains separately recorded,not assigned to source without confirmation.

**AC-18 remains PENDING.** Storage stores,reduced-motion-enabled/failure/no-JS hosted behavior,raw image/source equality and actual external-profile availability remain open. CSS matches after line-ending normalization and locale DOM signatures match;four exported image binaries/pixels differ from committed files despite matching dimensions,with raw-origin versus export processing unresolved. The screenshot also shows unreviewed extra index2.html/placeholder files. Exact upload event time is unconfirmed;student confirmsUTC+5for the visibleDec7 02:57file timestamp.

The student observed provider __test (Secure=false,HttpOnly=false;no value collected). Authored source writes none;official InfinityFree browser-security documentation supports provider attribution. **D-01:** the hosted blanket no-cookie privacy sentence needs a separately approved KK/RU/EN correction to distinguish author code from hosting. No source fix or reupload was made. Provider preflight requiresJS/cookies,so local no-script fallback is not proof of fresh hosted access without them. Headless/raw-access failures and successful normal in-app access are distinct;no protection bypass.

Results/provenance: docs/06_deployment.md,docs/04_testing.md,tests.csv and docs/evidence/t8/VALIDATION.md. Twenty-one new execution rows append to58prior rows;17scopedPASS and4retainedFAIL (access-method limitation,tool offset,export mismatch,hosted privacy discrepancy). The deployed commit is separate from the future final submission commit;no v1.0 tag,commit/push,reflection,Word/AI-exchange update or finalPDF is included. Stop for student review.

## Task #08 acceptance corrections — unuploaded working revision (7 December 2026)

This follow-up supersedes earlier agent-interface limitations where new evidence is available;all original observations and executions remain unchanged. D-01 is fixed in the local KK/RU/EN privacy strings,English fallback and docs/02_content_privacy.md:authored code implements no analytics,tracking,collection forms,own cookies or storage;InfinityFree may use technical security/automated-traffic cookies. All five CSS/module references use t8-20261207. Public host still serves committed127ec10/t7 until student reupload;do not mark hostedD-01 orAC-18 complete yet.

Normal existing Chrome158.0.8127.108 outside the restricted execution sandbox reached the host with defaultTLS and ordinary providerJS/cookies—no spoofing,cookie injection,challenge manipulation or TLS bypass. Direct same-origin fetch/Response.arrayBuffer SHA-256 proves **all four served480pxWebPs differ from committed files** and match earlier exports. Thus the discrepancy is not merely browser export processing. Actual response bodies and both hashes are saved under evidence/t8/corrections/origin-bodies/ and hosted-focused-results.json. Physicalhost-file versus serverresponse processing is not determined;unchanged committed originals are included in the student reupload list. Six authored text HTTP bodies match127ec10 afterLF normalization;no navigation/source-algorithm defect was found.

Hosted Local/SessionStorage were empty,IndexedDB database list and CacheStorage list empty before/after observed interactions;only provider__test cookie (Secure=false,HttpOnly=false,SameSite=Lax) was observed,without collecting values. Reduced-motion load and live change passed:normal reveal activity observed,reduce cancels/skips effects,opacity1,transition0s and focus preserved. Eighteen settled Education locale switches across three widths and both preferences preserved offset within0.391px/focus/lang. Preserve the student's normal observation and earlier in-app508.72px shift as historical;no meaningful implementation defect reproduced,so navigation code remains unchanged.

Actual GitHub destination loaded200. LinkedIn returned999;no bypass or profile/body extraction. Student must confirm the exact approved LinkedIn URL in a normal browser. Fresh hosted1440×1000/DPR1 initial final-document resources:10authored entries/238047decoded bytes;2additional provider requests (initial challenge document and aes.js) recorded separately;all12responses200,no captured failures/errors. DefaultTLS1.3/ZeroSSL accepted. This measures the **old deployed** release,not the new working copy or other viewport/DPR budgets.

Focused local correction checks pass:nine privacy-copy/locale/layout cases;English no-JS and locale-module-failure fallback;threeDPR1widths10requests/219610decoded bytes;key/metadata/inventory parity,five coherent version references and sixJS syntax checks. One initial T-75 harness selected the heading instead of the paragraph;its failed record is retained and onlyT-75 rerun. No full suite or screenshot was repeated.

Exact eight-file redeployment checklist and SHA-256 manifest: docs/evidence/t8/corrections/REDEPLOY.md and redeploy-manifest.json. Upload four changed authored files and four unchanged committed480pximages only;no documentation/private files. AC-18 remainsPENDING until student uploads,corrected public copy/raw hashes are verified,and LinkedIn/remaining acceptance is resolved. No automatic deploy,Git/release action,Word/AI exchange,reflection or finalPDF. Stop for student review.

## Task #08 final hosted check after reported reupload — 7 December 2026

The student reports replacing all eight requested files. Agent final verification nevertheless still receives the **old127ec10/t7 release**,not the local corrected working revision. Student report and contrary HTTP observations are both preserved. No source,original image,Word/AI file or earlier evidence was modified in this final pass.

T-79 FAIL:HTTP200index still contains the old blanket no-cookie English fallback. T-81 FAIL at first375pxEN privacy case;not a completednine-case finalmatrix. A bounded fresh-session diagnostic (T-83 FAIL) used normalno-store/no-cache requests and a harmlessuniquequery for all eight files. Every response still differs from the working upload manifest. DownloadedHTML and translations exactly match127ec10 afterCRLF/LF normalization,so all three correctedprivacy strings and the t8graph are not yet publicly established. Version queries alone do not change file contents. Headers/response bodies/hashes are preserved;local browser cache alone is not a sufficient explanation. Active-domain document root,selected upload copy or upstream caching require student/FileManager comparison;no cause is invented.

T-80 FAIL:actual same-originHTTParrayBuffer bodies for portrait,graduation,guitar andmedals480px still have the same mismatchingSHA256s as before. All are200image/webpRIFFfiles,but none matches its committedoriginal. No screenshot,canvas or re-encoded export is used. The source images remain untouched. Compare actual FileManagerDownload bytes from the active domain htdocs with corrections/redeploy-manifest.json;ifFileManager matches whileHTTPdoes not,investigate response/cache processing. IfFileManager differs,select the exact current local files,not the old committed/GitHubsnapshot. ExistingREDEPLOY.md lists all eight paths and hash procedure.

T-82 PASS (current served release only):fresh1440×1000,DPR1/2 each load10authored final-document resources,238047/433245decodedbytes respectively,under unchanged10request/1048576byte limits. Each fresh context additionally observes two provider requests (initial challenge document and aes.js). All12responses200,no missing/failed requests,authoredpage/consoleerrors orHTTP/mixed resources in the exercised loads. This successful subset does not establish the new privacy revision or imagebinary equality.

Reused supporting evidence:defaultTLS/ZeroSSLcertificate;T-69emptyLocal/SessionStorage/IndexedDB/CacheStorage and providercookieattribution;T-70reduced-motion load/live cancellation;T-71settled languageposition/focus (no defect reproduced),plus student's normal observation. Their original environments/dates remain unchanged;none was rerun unnecessarily. Localcorrectedcopy testsT-74–77remain valid but are not hosted acceptance.

T-84 PASS is supplied manual destination evidence:LinkedIn URL is correct and opens in an **authenticated Firefox session**. Unauthenticated profilevisibility is restricted by LinkedIn sign-in. AutomatedHTTP999remains in T-72,consistent with automated-access restrictions but without independently establishedcause. No new LinkedIn request,URLchange or source correction. GitHub's previous manual and agent200evidence is reused. The external access policy is a disclosed limitation,not an unresolved wrong-profile claim.

**AC-18 remainsPENDING;website is not ready for final release.** Blocking verification issues are the still-old privacy/version files and four actualimagehashmismatches. Future finalsubmissioncommit/v1.0 remains distinct from originalbase127ec10 plus the uncommittedworkingprivacycorrection. No commit,push,tag,deploy,reflection,report or source edit occurred. Detailedrecords:docs/evidence/t8/final/hosted-results.json,freshness-results.json,diagnosis.json,student-confirmation.json;allpriorfailed/pass/manualevidence retained. Stop for student review.

## Task #08 final release assessment after Upload & Unzip (7 December 2026)

**Decision:AC-18 PENDING;not ready for final release because of mixed JavaScript deployment—not because image hashes differ.** The student reports complete src Upload & Unzip. New actualHTTP200index.html now matches the working correctedEnglishfallback and has t8CSS/mainURLs. CSS/navigation also match. However main.js,localization.js andcontent/translations.js still return their older bodies/hashes. InternalT7imports/oldtranslationcopy therefore remain;activatingEN at375px overwrites the correctstaticparagraph with the old blanketno-cookies text. CorrectKK/RU disclosure is not established. T-85/T-87FAIL preserve this meaningfulfunctional/privacy discrepancy without source edits or a fullsuite. EntryURLqueryversions alone do not prove uploadedcontent coherence.

### Image inequality:requirement interpretation and suitability

Re-read official Lesson14pp32–33,50–51 and SubmissionGuidepp1,3–4,plus unchangedAC-18/17/19. Mandatoryconditions concern HTTPS,workingessentiallinks/assets,completeusablelanguages,privacy/security,noauthoredruntimeerrors,safeDOMrendering and traceable evidence;theGuide requires src representing the uploadedwebsite and finalcommittag/submission artifacts. None explicitly requires cryptographic equality of deliveredimagebytes. Do not replace these criteria with an inventedSHA gate or weaken any existing criterion. Exactimagebytecomparison remains a valuable reproducibilitydiagnostic,whoseFAIL history is retained;it is not by itself a mandatoryfunctional/security failure when deliveredassets remain suitable and differences are disclosed.

The four actualHTTPbodies retain the reported12808/30278/44816/44672byte hashes and differ from localcommitted originals. They are validWebP with unchanged480×640,480×766,480×640,480×360dimensions. All four were visually inspected:approvedportrait,closedcertificategraduationcrop,guitar/toy andmedalcollection remain recognizable;no added person or readableprivatedocumentinterior observed. EXIF/XMP/IPTC absent. MeanabsoluteRGBdifferences versus source range0.91–2.14(outof255),PSNR38.48–44.94dB;these support limitedpixelvariance,not pixel/binaryidentity or proof of processingcause. Current hostedimage decoding/functionality succeeds and budgets pass. No sourceasset was altered merely to match hosting.

Distinguish three layers:local committed originals are unchanged;actualHTTP responses are verifieddifferent;physicalFileManagerstorage bytes remain unverified. Export-only explanation was excluded by directsame-originarrayBufferhashes. It is still unknown whether uploadedstorage bytes or serverresponse processing differs. Record this as a delivered-asset reproducibilityvariance/possiblehostinglimitation,not a provenproviderconversion. Preserve bothhashsets,actualresponsebodies and sourceprovenance for submission;FileManagerDownload hashes can resolve storage attribution withoutanotherblindupload.

### Reused evidence and smallest corrective action

T-88PASS:current1440×1000/DPR1/2 has10authoredresources/237927and433125decodedbytes respectively,under10request/1MiBbudgets;two providerrequests separate,no missingHTTP200assets,console/pageerrors or insecureURLs in exercisedloads. Certificate,T-69storage,T-70reducedmotion,T-71settledlanguageposition andmanualprofileevidence are reused with theiroriginalscope. LinkedIn correctdestination/authenticatedFirefoxPASS;unauthenticatedvisibilityrequiresplatformsignin;historical999remainsseparatewithcauseunconfirmed. No newprofile requests. Priorstudentnormalanimation/languageswitchobservations remain distinct from the reproducedcopy issue.

Smallest remaining corrective action:verify FileManager **Download** contents/hashes for htdocs/assets/main.js,htdocs/assets/localization.js andhtdocs/content/translations.js against the exact currentlocalworkingfiles in corrections/redeploy-manifest.json. The oldcommitted127ec10snapshot does not contain this uncommittedprivacycorrection. Ifdifferent,replace only these three confirmedstaleJSfiles in the active domain documentroot,ensuring nested-file overwrite;thenverify actualHTTP bodies/internalt8imports andprivacycopy afterEN/RU/KKactivation. IfstoragehashesmatchbutHTTPdoesnot,retain that evidence and investigate provider/domaincache instead of repeateduploads. HTMLisnowcorrect;do not keepreplacingit or modifyingimages without newdiagnostic evidence.

After the threeJSbodies and activatedprivacydisclosures match and affectedchecks pass,there is no identified mandatory reason to block solely on documentedimageinequality;recommend proceeding to separatelyauthorizedfinaldocumentation/reflection. At present those conditions do not pass,soAC-18 remainsPENDING. No sourcechange,originalimageedit,upload,screenshot,Word/AIreport,reflection,PDF,commit/push/tag was performed. Evidence:docs/evidence/t8/assessment/hosted-results.json andimage-analysis.json;all previousfailed/manualresults retained. Stop forstudentreview.

## Task #08 versioned JavaScript filenames — local correction (7 December 2026)

The student reports that repeated replacement and private browsing still restore the old privacy statement after all three language activations (infinityFreeMentioned=false). This is supplied manual evidence, not a new agent-hosted test. The authorized local correction replaces three query-versioned module paths with assets/main-t8.js, assets/localization-t8.js and content/translations-t8.js. The index entry point and two module imports use these filenames without query strings. CSS and navigation.js retain ?v=t8-20261207. There are still exactly six authored HTML/CSS/JS files, with no duplicate old modules in src/. Privacy wording, navigation, motion and images are unchanged by this correction.

T-90 PASS: exact before/after source comparison allows only those entry/import changes and renames; four runtime modules plus the focused harness pass Node syntax checks; locale keys, static English fallback and corrected disclosures match; all pre-existing evidence hashes are preserved. T-91 PASS: nine local combinations (375/768/1440 px × EN/RU/KK) activate the exact corrected privacy copy with InfinityFree disclosure, correct lang/title, retained language-button focus and no privacy clipping or horizontal overflow. T-92 PASS: complete corrected English fallback without JavaScript and with the renamed locale module deliberately unavailable. T-93 PASS: exact five-resource CSS/module graph, no captured normal-load console/page errors or failed requests, and DPR 1 budgets: 375 px: 10 requests / 219,577 decoded bytes; 768 px: 10 requests / 219,577 decoded bytes; 1440 px: 10 requests / 219,577 decoded bytes. Measurements include loading all four image elements; no DPR 2 or unrelated regression rerun was needed for filename changes.

These are four focused test cases, including nine language/viewport observations, not a new full-suite or hosted acceptance run. Earlier failures and manual observations remain unchanged. Evidence: docs/evidence/t8/module-filenames/source-results.json, local-privacy-results.json, source-check.py, local-check.cjs and upload-manifest.json. Current local checks use the renamed paths; historical harnesses/snapshots retain their original paths and must not be rewritten.

**AC-18 remains PENDING.** No deployment was performed. Upload the three newly named modules first (translations, localization, main), then replace index.html last; see docs/evidence/t8/module-filenames/REDEPLOY.md. Verify the actual public response graph and activated KK/RU/EN privacy statements before hosted acceptance. Existing certificate, storage, reduced-motion, language-position and external-profile evidence retains its original scope. The previously documented image inequality remains a separate reproducibility limitation; no image investigation or change was repeated. Deployed source baseline 127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06 remains distinct from this uncommitted working correction and any future final submission commit/tag.

## Task #08 final hosted acceptance — 7 December 2026

AC-18 PASS: T-94–96 verify all six hosted text bodies against the working candidate, the correct versioned module graph, static English and activated KK/RU/EN privacy at three widths, and a clean hosted load. DPR1 at1440×1000:10 authored requests/237641 decoded bytes; provider verification traffic is separate. Seven supplied manual checks also PASS (T-97); T-98 records acceptance synthesis using earlier HTTPS, navigation, accessibility, storage, motion, security and approved-link evidence. Historical failed checks are preserved.

The observed stale-JS behavior is resolved; its exact hosting/cache cause is unknown. Image binary inequality remains a documented reproducibility limitation, not a standalone blocker; no binary equality or server conversion is claimed. Provider JS/cookies/no-JS limitation and external LinkedIn sign-in restriction remain. Authenticated LinkedIn destination was manually verified; historical automated999 is separate. See docs/04_testing.md, docs/06_deployment.md and docs/evidence/t8/accepted/. Deployed provenance is127ec10 plus working privacy/filename corrections, not a new committed release. Proceed only after student review/authorization to final documentation/reflection; no reports, source edits, upload, commit/push/tag occurred in this acceptance step.

## Final documentation and submission preparation — 7 December 2026

The student approves the accepted hosted candidate and AC-18 PASS. Local Word reports now include Task8, the complete556-word reflection and genuine engineering exchanges13–18. There are17 substantive Markdown exchanges02–18; empty01 is excluded. All111 prior test/manual/review rows are unchanged (97distinct IDs;88PASS/23historicalFAIL). No source/image changes or testing occurred during documentation. Current source names in the repository map remain authoritative.

submission.json and02_Source.txt/04_Demo.txt are prepared with confirmed identity, supplied group label and actual URLs; no shareable Codex project URL exists in the supplied evidence, so the value is empty pending instructor confirmation. v1.0 remains planned. Both final PDFs require manual Microsoft Word export/visual verification because the bundled renderer is unavailable; no placeholder PDF was created. PPTX creation is separately pending approval of docs/09_presentation_outline.md. See submission/README.md and docs/evidence/final-documentation/VALIDATION.md for exact completion status, manual steps and release gates. Teacher checkpoints remain unverified; the acknowledged missed deadline is not represented as timely submission. No commit, push, tag, redeploy or form submission was performed.
