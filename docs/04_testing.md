# Testing, security and quality

Task #06 Phase 1, 7 December 2026 (Asia/Qyzylorda, UTC+5). The student accepts the implementation; supplied other-person manual results are recorded below. Hosted HTTPS acceptance remains pending until Task #08. The student's earlier barely noticeable animation is usability feedback, not proof of total animation failure. No teacher approval is claimed.

Official basis: Lesson14 Task#06 pp.28–29 requires traceability, >=12 tests, suitable automation, another manual participant, compatibility, security/failure/source backup and deployed checks. Submission Guide p.2 controls CSV columns and PASS/FAIL values. The current request raises the applicable test target to >=20. Requirements and budgets are unchanged.

## Automated checks

**30 distinct executed local cases; latest 30 PASS /0 FAIL under stated conditions.** CSV retains35 execution rows:30PASS and five earlierFAIL attempts (privacy defect, reveal sampling, two default-native-scroll assertions and archive line endings). These are not35 distinct tests. No unexecuted/N/A/manual/hosted scenario is fabricated as a PASS/FAIL execution. All 20 AC are mapped; 19 now have scoped local/manual evidence. AC-15 is PASS based on supplied Participant A results (T-31–33); T-15 remains the historical automated proxy. **AC-18 and hosted HTTPS remain PENDING until Task #08.** Ten manual PASS rows supplement, without altering, the 30 automated cases and five earlier failed attempts: 45 execution rows, 40 PASS / 5 historical FAIL.

Environment: Windows AMD64, Python3.12.16, Node24.22.3, Playwright1.62.1, Chrome158.0.8127.108, Edge158.0.4370.61, Git2.54.0.windows.1. Existing tools only. Both browsers use Chromium; Firefox 161.0.1 was manually tested by Participant A; it was not an automated browser-matrix run. Safari was not tested. No wider engine claim.

Local preview: `python -m http.server 8066 --bind 127.0.0.1 --directory src`. Each browser executed375×900,768×1000,1440×1000 at DPR1 and EN/RU/KK (18 matrix cases total), plus three no-JavaScript widths each. Task#06 copies adapt T5 checks; old scripts/evidence were preserved. These are new executions, not relabeled old T5 outcomes.

| Command | Actual result |
| --- | --- |
| `python -X utf8 docs/evidence/t6/source-check.py` | Exit0; six authored files/105247bytes, exact inventory/locale/English parity,20 subjects,10 skills/10 foundations, markers/links, eight WebP metadata and immutable first-output manifest. |
| `node --check` four runtime JS files and T6 browser scripts | Exit0; final command record in VALIDATION. |
| `node docs/evidence/t6/browser-regression.cjs` with each browser | Exit0 each; eight anchors/focus, localized targets/meta/alt, native accordions/20 descriptions, bulk controls/state retention, typography/semantics, reduced motion, responsive geometry, console/resources/storage, no-JS and three locale-failure scenarios. |
| `node docs/evidence/t6/focused-check.cjs` | Initial exit1:15PASS/two harness-environment failures; selected reruns only. T-21 PASS in run02; T-23 PASS with native smoothing flag in run03. |
| `python -X utf8 docs/evidence/t6/security-check.py` | Initial archive assumption exit1; corrected scanner/recovery exit0. Final scope/counts in security-results.json. |

### Requirements traceability

| AC | Executed test | Current criterion status | Limits/pending evidence |
| --- | --- | --- | --- |
| AC-01 | T-01 | PASS — local executed scope |  |
| AC-02 | T-02 | PASS — local executed scope |  |
| AC-03 | T-03 | PASS — local executed scope |  |
| AC-04 | T-04 | PASS — local executed scope |  |
| AC-05 | T-05 | PASS — local executed scope |  |
| AC-06 | T-06 | PASS — local executed scope |  |
| AC-07 | T-07 | PASS — local executed scope |  |
| AC-08 | T-08 | PASS — local executed scope |  |
| AC-09 | T-09 | PASS — local executed scope |  |
| AC-10 | T-10 | PASS — local executed scope |  |
| AC-11 | T-11 | PASS — local executed scope |  |
| AC-12 | T-12 | PASS — local executed scope |  |
| AC-13 | T-13 | PASS — local executed scope |  |
| AC-14 | T-14 | PASS — local executed scope |  |
| AC-15 | T-31, T-32, T-33 (T-15 historical proxy) | PASS — supplied other-person manual results | Each destination reported within two activations; exact counts, coaching details and raw session recording not supplied. |
| AC-16 | T-16 | PASS — local executed scope | Focused keyboard/semantics/alt/intended contrast; not comprehensive accessibility certification. |
| AC-17 | T-17 | PASS — local executed scope | Defined patterns/reachable local history; not a guarantee of absence of all private data. |
| AC-18 | T-18 | PENDING — public HTTPS host | T-18 local DOM/locale/HTTPS-reference check only; hosted requests/TLS/availability pending. |
| AC-19 | T-19 | PASS — local executed scope | Local candidate, empty contexts/DPR1; deployed repetition pending. |
| AC-20 | T-20 | PASS — local executed scope | Exact locale parity and isolated text-only trial; no CSS/dependency change. |

### Performance and accessibility

Both browsers measured **10 first-party requests /219757 decoded bytes**, initially and after all sections, at every tested width. Limits remain10requests/1048576bytes. This is1071bytes above Task#05's218686, reflecting current copy/motion code; no new resource/image/dependency. Document+CSS+fourJS modules+four480px WebPs are counted. No hosted additions, real-network timing/Core Web Vitals or other DPR/candidate-size claim; repeat on actual host.

Eight intended opaque text/background pairs measure6.5:1–17.18:1. Nine focused keyboard cases traversed every visible enabled link/button/summary with3px focus and no observed trap; regression exercised Enter/Space/menu/Escape, landmarks/headings, native expanded states, metadata/labels/alt and retained section/open-category state. The targeted adapted glyph checker also passed nine current Kazakh/Russian/English font/script and keyboard-anchor cases without capturing more images. Nine image-geometry cases show contained media, no horizontal overflow and full-width medals. Two screenshots were visually inspected. These checks do not certify WCAG, every zoom/device/screen reader or fluent translations.

## Manual user testing

Participant A (a person other than the student), 2026-12-07; Acer Nitro 5, Windows 10 22H2, Firefox 161.0.1. Results were supplied by the student; the agent did not observe the session. No exact navigation counts, viewport dimensions, screenshots, coaching details or participant retest were supplied or inferred.

| Test | Reported task | Result |
| --- | --- | --- |
| T-31 | Education within two navigation activations | PASS |
| T-32 | Projects within two navigation activations | PASS |
| T-33 | Contact within two navigation activations | PASS |
| T-34 | Switch to Kazakh | PASS |
| T-35 | Switch to Russian | PASS |
| T-36 | Switch back to English | PASS |
| T-37 | Expand/collapse subject categories | PASS |
| T-38 | Review readability and photographs | PASS |
| T-39 | Review navigation and animations | PASS — animation concern |
| T-40 | Review mobile layout | PASS |

Original participant feedback (verbatim): "Также нет анимации на сайте. Все такое же резкое."

Supplied translation: "The website still has no noticeable animations. Transitions remain abrupt."

### Subsequent student verification — distinct from participant testing

The student subsequently confirmed that Windows system settings restricted animations. After changing those settings, all website animations worked correctly. This is a student-reported environmental cause and successful real-world confirmation of reduced-motion behavior, not a source-code defect or a participant retest. No source correction was required; exact Windows option, measurement and viewport were not supplied.

AC-15 is now PASS on the supplied destination-finding results; the exact one-versus-two action count is unknown. Manual Firefox results are separate from the automated Chrome/Edge matrices. Language switching does not establish human translation approval.

## Defects and corrections

| Finding | Action/evidence | State |
| --- | --- | --- |
| AC-08 explicit no-collection/tracking/storage wording absent | privacy-before.json; added factual KK/RU/EN clause, English fallback and synchronized inventory | Corrected; T-08 PASS. |
| Student found previous motion barely visible | One-time760ms/28px reveals,65ms stagger(max195),3px hover elevation/glow; no CSS-hidden content. Reduced motion skips/cancels motion; native accordion remains. | Automated parameters PASS; original participant concern retained. Student subsequently confirmed all animations worked after changing Windows restrictions; environmental cause, no code fix. |
| Birthplace/music correction | Age19 as supplied; born in Kaskelen, Kazakhstan, still lives there; all five requested artists in concise trilingual copy/fallback/inventory | Exact parity PASS; human linguistic review pending. |
| Reveal sample taken during stagger delay | Preserved run01 failure; wait until delay+100ms before sampling active opacity | Harness corrected; run02 PASS. |
| Default headless native smooth request jumps | Two T-23 failures and smooth-diagnostic.json show requested smooth/reduced=false but immediate endpoint. With `--enable-smooth-scrolling`, intermediate positions/focus/locale/history pass. | Environment limitation retained; no claim of fixed platform settings or universal student rendering. |
| Archive/raw Git bytes differed | core.autocrlf=true exported six text files as CRLF; all matched after normalization. Per-command core.autocrlf=false enables exact comparison. | Harness corrected, no Git config/history change or corruption; recovery PASS. |

User anchor activation focuses heading without an extra focus scroll, retains fragment history and requests native smooth except reduced motion. Locale changes stop in-flight smooth movement before capturing/restoring section. Content is readable without animation APIs; English anchors/details survive no JS. All five CSS/JS resource URLs use coherent `t6-20261207`. No redesign/runtime dependency.

## HTTPS, input validation, secrets, authentication, failure handling, backup

- Authored external URLs are the two approved HTTPS profiles; assets are local, no insecure remote/font/embed. Loopback HTTP is development only. Actual public TLS/redirects/mixed content/headers/platform injections remain untested.
- Locale allowlist/nonempty-string/schema/required-target validation and rollback use fixed textContent/alt/aria/meta targets. Synthetic markup rendered literally with no injected node/script; unsupported locale retained English. Missing/corrupt locale data preserved English/navigation. Focused validation, not penetration testing.
- Current authored text and all reachable local historical text blobs were scanned with defined credential/contact patterns and prohibited paths; no detected matches/prohibited history files. See final JSON for actual counts. No sensitive values are logged. Pattern review cannot prove absence of every secret; remote-only/unreachable history is outside scope. Private originals stay ignored; eight unchanged public WebPs contain no EXIF/XMP/IPTC. Rights remain student-confirmed ownership OR publication permission, not blanket license/other-person consent.
- Link activation tests intercept navigation to the exact approved URLs; external availability/account ownership are not established. No profile content imported. Observed normal requests are first-party only, storage empty and no console/page/failed-request errors. Deliberate locale aborts are isolated. Hosted behavior may differ.
- Forms/authentication are absent by approved architecture: **not applicable**, not executed passing tests. No test login/password to publish. Generic assignment forms applicability can be clarified at teacher review.
- Git connectivity exit0;15 committed source members recovered/compared and14 current website files backed up in a separate local TEMP ZIP and reopened/compared. Local recovery is verified, not remote/off-device disaster recovery. Current changes remain uncommitted. Never deploy evidence/private originals/.git/reports/course materials.

### Deployed-site procedure — PENDING

Planned URL: https://nikolay-ishutin.infy.click/ . Current deployment record is blank and submission metadata remains placeholder; deployment is not evidenced. **No hosted request/test was executed here**, so no public availability/deployment claim. AC-18 is pending; hosted repetition of AC-09–14/16/17/19 remains a release gate.

After separately authorized deployment, record real URL/date/timezone/candidate commit/browser versions. Verify valid TLS/certificate/final HTTPS URLs and redirect policy; all essential requests/assets/MIME types, mixed content, console and host-added scripts/cookies/requests. On desktop/mobile exercise eight anchors, three locales/meta/alt, keyboard/accordions, responsive containment, reduced motion and no-JS/failure behavior where feasible. Check actual profile responses. Re-measure empty-cache decoded bytes/requests, separating authored/host-added resources without weakening budgets. Inspect public boundary/storage and upload only src contents. Save actual hosted screenshots/network evidence and results; never prefill PASS/FAIL before execution. No deployment authorized here.

## Evidence and remaining limitations

Reusable scripts, exact request, environments, original failed attempts and results: `docs/evidence/t6/`. Exactly two new screenshots, desktop-final.png/full desktop and mobile-final.png/first viewport, inspected for readable copy/cards/photos. Old prompts/first output/all T1–T5 evidence, requirements, diagrams, Word reports and AI exchanges remain unchanged.

Pending: public HTTPS/AC-18 and hosted repeats in Task #08; human KK/RU/EN review; external profile availability; broader Firefox automation/Safari/device/DPR/zoom/assistive technology coverage; broader security/remote recovery and teacher checkpoints. The separate historical headless native-smoothing limitation remains scoped to that environment. No website tests were rerun in Phase 2; no source-code correction, new screenshot or participant retest was performed.

## Task #07 focused follow-up — 7 December 2026

Reviewed baseline `2033909da76e27c00f2de7e02cbbf6ac7b22ba44`; subsequent student approval authorizes focused F-01/F-03 corrections and working records only. Official T7 review/decisions are in 05_ai_review.md. Requirements, earlier executions and all T1–T6 evidence are unchanged. The 45 T6 rows above retain their historical scope: the earlier T-16 checked forward traversal/outline geometry, not the stronger header-occlusion assertions introduced here.

### Conflicting observations and before results

The student reports no sticky-header overlap during their manual procedure. Browser/viewport/settings/recording were not supplied, so the agent does not claim student reproduction or independent verification of the correction. Before editing source, the agent reconfirmed the original Chrome158.0.8127.108/headless/375×900/DPR1/EN/reduced-motion conditions: Menu → Contact → Tab twice to LinkedIn → Shift+Tab seven times. Databases label y18.27–40.77 was covered by the header y8–78, and all three control hit tests failed. This is a reproducible scoped observation alongside the student's different observation, not a universal-browser claim. T-41 FAIL is preserved in evidence/t7/before.json.

The same before run records T-45 FAIL for image-slot efficiency: guitar declared100vw/480px but rendered84/104/116px at375/768/1440. AtDPR2 it selected108930-byte960px instead of sufficient38540-byte480px. This was not a demonstrated performance-budget failure.

### Corrections and retained intermediate failures

Final CSS adds measured top scroll clearance and12px bottom clearance only to links/buttons/summaries inside main, preserving original section/main anchor margins and all navigation/localization/history logic. Guitar sizes now matches84/104/116px; no images or visible layout dimensions changed. All five CSS/JS query versions consistently advance to t7-20261207.

Intermediate after-run-01.json is retained: T-41/T-45/T-46 passed, T-42 failed on a harness assumption and T-43 exposed a real regression in the first attempted root scroll-padding correction. The harness now distinguishes a higher-layer skip link from actual header occlusion by hit testing; the root inset was removed in favor of scoped content-control margins. The intermediate locale shift is not misrepresented as a baseline defect.

### Final focused results

| Test | Executed scope | Final result / evidence |
| --- | --- | --- |
| T-41 / AC-16 | Exact original closed-menu reverse-keyboard procedure | PASS; t7/after-run-02.json |
| T-42 / AC-16 |18 width/locale/category-state cases;36 forward/reverse traversals;924 focused-control observations;viewport containment,header intersection,three hit tests,outline;menu open at375/768 | PASS; t7/after-run-02.json |
| T-43 / AC-09 | Eight anchors at all three widths;locale section/focus and open-state restoration;menu Escape focus;Back/Forward fragments | PASS; t7/after-run-02.json |
| T-45 / AC-19 | Actual84/104/116px guitar slots;DPR1/2 select existing480px;adequate physical pixel resolution | PASS; t7/after-run-01.json;final source reconfirmed by T-46 |
| T-46 / AC-19 | Fresh empty-cache contexts at375/768/1440 × DPR1/2;initial and all-image decoded network budgets;guitar selection;overflow and normal errors | PASS; t7/after-run-03.json |
| T-23 / AC-09 | Only affected existing native smooth/focus/locale/history case, adapted import queries | PASS with --enable-smooth-scrolling; t7/reused-t6/affected-results.json |
| T-24 / extra | Only affected existing reduced-motion load/live change/navigation/transition/API fallback case | PASS; t7/reused-t6/affected-results.json |

Chrome158.0.8127.108, Playwright1.62.1, Node24.22.3, existing Python3.12.16, Windows. Other T6 regression/content/security suites were not rerun. No screenshots were generated. Original F-01 reproduction uses in-memory routes matching the review; other new cases use a self-contained loopback no-store HTTP server. A separate loopback preview serves only the two selected T6 cases. See t7/VALIDATION.md for commands/exits and actual source/image hashes.

Final initial loads vary8–10requests. After all images:10requests/219983decoded bytes atDPR1;10/390677 atDPR2, below unchanged10request/1048576byte budgets. The226-byte DPR1 increase over T6 is authored source text; the DPR2 guitar saves70390image bytes relative to its former960px selection. Existing480px guitar covers the maximum232px DPR2 requirement without asset regeneration or changed rendering dimensions. This establishes pixel sufficiency, not subjective student visual acceptance or hosted behavior.

CSV now has58execution rows:49PASS and9retainedFAIL,45distinct test IDs with latest45PASS under their stated conditions. The13new execution rows include before failures, intermediate failures/passes and final affected-case reruns. All20AC remain referenced. No earlier PASS was overwritten or silently promoted to stronger coverage. F-02 is an acknowledged evidence limitation, not an executed website test; the unchanged empty Exchange#01 is excluded from the nine substantive records.

AC-15 retains supplied T6 manual evidence; no new participant result or student retest of this fix is claimed. **AC-18/hosted HTTPS remains PENDING until Task #08**. The affected native interpolation check uses an explicit Chrome flag and does not resolve historical default-headless settings. Human linguistic review, broader devices/zoom/screen readers/engines, comprehensive security, external-profile availability and actual hosted resources/storage/performance remain unverified. Source syntax and final record/diff integrity are recorded in t7/integrity.json. No Word/AI-exchange update, commit/push/tag/deploy or Task #08 is authorized. Stop for student review.
