# Testing, security and quality

**Current status (7 December 2026): AC-18 PASS — final hosted engineering acceptance. See the final hosted acceptance section at the end and evidence/t8/accepted/. Earlier pending/failed results below retain their original historical scope. Final documentation/reflection and release actions remain separately gated.**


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

## Task #08 hosted verification — 7 December 2026 (UTC+5)

Student-reported upload: InfinityFree File Manager, https://nikolay-ishutin.infy.click/, deployed source commit127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06. Local HEAD matches;future final submission commit/tag remain separate. Student confirmed UTC+5 Almaty for the screenshot's Dec7 02:57 file timestamp;exact upload event time is not independently established. Two supplied screenshots are copied to evidence/t8/;no extra screenshot or local website suite was generated/run.

Headless Chrome failed before a response with ERR_NETWORK_ACCESS_DENIED;web reader inaccessible;curl HEAD exited56. T-47 is a genuine access-method FAIL,not a proven public-site outage. Normal in-app browser opened the actual site and performed hosted DOM/keyboard tests without any challenge intervention. Underlying in-app engine version was not exposed;do not label it as the unsuccessful Chrome158probe. Full TLS/network/storage/media controls were unavailable through that interface.

| Test IDs | Actual hosted scope/result |
| --- | --- |
|T-48–49|PASS scoped HTTPS rendering and final HTTPS URL after HTTP entry;redirect status/chain not measured.|
|T-50|PASS72navigation hash/focus activations in nine width/locale cases.|
|T-51–54|PASS KK/RU/EN text/title/description/lang/UTF-8 signatures;137text targets,6labels,4alts at all widths;not linguistic certification or file-byte equality.|
|T-55|PASS no horizontal overflow:requested375/768/1440 includes15px scrollbar;actualclient/scroll360/753/1425 match.|
|T-56|PASS54Enter/Space category checks;all20complete descriptions exposed per case.|
|T-57|PASS hosted T7 reverse-focus path and Escape return;Databases control/label below header,center hit visible,3px outline. This is one normal-motion in-app path,not a repeat of924local observations.|
|T-58–59|PASS exact approved hrefs and scoped console/DOM collection boundary;no actual profile availability or full storage/network proof.|
|T-60|FAIL tool-driven Education offset assertion:93.89→602.61px despite still visible section/focus/lang. Student reports normal switching/no perceived jump;cause unconfirmed,source unchanged.|
|T-61|FAIL export-equivalence assertion:CSS matches afterLF normalization;fourWebP containers and pixels differ with same dimensions. Raw-origin versus export processing unresolved;not a declared source defect.|
|T-62|PASS focused local release source/history patterns and image metadata;not full hosted security.|
|T-63–66|PASS supplied Firefox normal-motion/locale,certificate,initial performance and scoped Network/Console checks;not agent-observed manual sessions.|
|T-67 /AC-08|FAIL confirmed hosted privacy discrepancy D-01:blanket no-cookie text versus provider __test. Separate source-correction authorization needed.|

The student supplied Firefox161.0.1,1870×499CSSpx,DPR1 results:valid wildcard infy.click certificate,ZeroSSL ECC DV SSL CA2,valid2026-11-04 to2027-02-02;8HTTPS requests plus1dataURI in Network,displayed status200,0failed/HTTP/mixed-content entries and no console errors;expectedt7versions. Performance API8navigation/resource entries,148559decoded bytes;initial budget PASS only for that viewport/DPR and asset-cache-disabled load. Network148.56kBresources/69.84kBtransferred,1.28scompletion,199msDOMContentLoaded,1.54spageLoad. No inference about all lazy images,otherDPR/viewports or first-visit provider overhead. Old219983/390677byte values remain **local T7**,not new hosted measurements.

Student reports __test on deployed host with Secure=false,HttpOnly=false;value not collected. Authored source has no cookie/storage API usage. Official InfinityFree browser-security documentation names __test/?i=1 and mandatoryJS/cookie preflight;provider attribution is supported (provider-attribution.json). D-01 means hosted public copy needs to distinguish author code from hosting behavior. No source change was made. Local Storage,Session Storage,IndexedDB and Cache Storage remain individually unconfirmed. Normal animations worked with reduced motion disabled;enabled reduced-motion hosted behavior remains unverified. Provider preflight can prevent fresh no-JS access despite the local static fallback.

**AC-18 remains PENDING**,despite partial PASS rows. Hosted storage/provider behavior,raw-origin asset/source consistency,actual external-profile availability,enabled reduced motion and failure/fallback limits remain open. AC-08's local historicalPASS is preserved;T-67 adds the newly discovered hosted discrepancy without rewriting it. AC-10–13 scoped text checks pass;T-60's tool observation is retained alongside supplied normal manual use,without assigning a source cause. New T-47–67 rows append to all58prior executions;earlier history is preserved. Docs/06_deployment.md and evidence/t8/ contain provenance,methods,source comparisons,manual evidence and release risks. No Word/AI-exchange/reflection/finalPDF/commit/push/tag or source correction is included. Stop for student review.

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

**Current engineering decision: AC-18 PASS. The hosted candidate is ready to proceed to separately authorized final documentation and reflection.** This supersedes earlier pending decisions without changing historical results. It is not teacher approval, a final submission completion claim, or authorization to commit, push, tag or deploy.

The student confirms deployment of the versioned modules, four expected JavaScript resource paths and InfinityFree disclosure after KK/RU/EN activation: seven supplied manual checks PASS. Browser/version and exact time were not supplied for this latest manual check; it is not agent-observed evidence. Filename versioning resolved the observed mixed deployment; the underlying hosting/cache mechanism remains unconfirmed. See evidence/t8/accepted/student-confirmation.json.

New focused checks in normal Chrome158.0.8127.108 (default TLS, ordinary provider verification, no protection bypass):

| Test | Actual result |
| --- | --- |
| T-94 | PASS: all six authored HTML/CSS/JS HTTP text responses return200 with expected MIME types and match current local candidate after LF normalization; UTF-8 text SHA-256 values also match. Static English disclosure and main-t8 → localization-t8 → translations-t8 imports verified; navigation.js and styles.css retain v=t8-20261207. Actual fetched text bodies saved. |
| T-95 | PASS: nine viewport/language observations (375/768/1440 × KK/RU/EN), exact corrected disclosure, lang/title, privacy anchor/hash/heading focus, no clipped paragraph or horizontal overflow. These are observations within one regression case, not nine separate tests. |
| T-96 | PASS: fresh1440×1000/DPR1 load including all four images:10 authored resources,237641 decoded bytes; all resources200/HTTPS, no captured console/page errors or failed requests. Final document uses exactly the four expected JS resource URLs, with no old module requests. Provider challenge/document/aes.js requests are recorded separately, excluded from authored budgets. |
| T-97 | PASS: seven student-reported manual resource/privacy checks, separately attributed. |
| T-98 | PASS: AC-18 evidence synthesis; existing HTTPS, navigation/accessibility, safe-rendering/secrets, storage, motion and approved-link evidence combined with T-94–97. This is an acceptance review, not another browser execution. |

Reused without rerunning: T-49 HTTPS entry (upgrade versus server redirect not established), T-50–57 navigation/localization/accordions/responsive/focus, T-62 security/history, T-64 certificate, T-69 storage, T-70 reduced motion, T-71 settled language position, T-84 manual LinkedIn and T-89 image suitability. Prior DPR2 hosted budget T-88 remains433125 decoded bytes/10 authored resources for that earlier candidate; it is not a new DPR2 measurement of renamed modules. T-90 proves filename/import-only changes since local privacy correction; safe text rendering and security logic are unchanged.

| Requirement chain | Acceptance evidence | Current status |
| --- | --- | --- |
| NFR-05 → US-15 → AC-18 | T-94–98 plus reused HTTPS, links, security/history and safe-rendering inspection | PASS — scoped engineering hosted acceptance |
| FR-08 → US-08 → AC-08 | T-94 static EN; T-95 activated KK/RU/EN; T-97 manual confirmation | PASS — corrected provider-cookie disclosure |
| NFR-06 → US-16 → AC-19 | T-96 current DPR1; prior T-88 DPR2 with original scope | PASS — 10 request/1MiB budgets in measured contexts |

Remaining limitations are retained: four delivered480pxWebPs differ from committed originals; approved dimensions/content, metadata privacy, functionality and budgets were already verified. This is a reproducibility limitation, not a standalone mandatory release blocker. Storage-file versus HTTP-processing attribution remains unknown; no new image investigation was run. InfinityFree's mandatory JS/cookie preflight may prevent a fresh no-JS visit; authored English fallback remains complete. Provider __test cookie flags and behavior are separate from authored code. LinkedIn correct destination and authenticated Firefox access PASS; unauthenticated visibility requires platform sign-in; historical automated999 remains separate with unconfirmed exact cause. Student's normal language-position observation and earlier tool discrepancy remain preserved. Broader browser/accessibility/translation guarantees are not inferred.

Deployment provenance: original committed source127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06 plus the working privacy and versioned-filename corrections. Six current hosted text bodies match the working candidate; this is not full binary identity of the whole src tree. Prior source commit is not a claim that the corrections are committed. Final submission commit/tag remains unselected. Student upload date:7December2026 (UTC+5 context), exact final upload time not independently timed. No source/image edits, unrelated tests, screenshots, uploads, reports, reflection, Git/release action or teacher-checkpoint record was made.

Evidence: docs/evidence/t8/accepted/hosted-check.cjs, hosted-results.json, saved response text files, student-confirmation.json and acceptance-decision.json. Historical failed checks, subsequent corrections and manual results remain intact. Stop for student review.

## Final documentation reconciliation — 7 December 2026

Final documentation reconciliation: docs/tests.csv is unchanged at111 recorded execution/manual/review rows across97 distinct test IDs:88PASS and23historicalFAIL. Three final browser cases T-94–96, one supplied manual evidence record T-97 and one acceptance synthesis T-98 are distinct categories; nine locale/viewport observations and924Task7 focus observations are not separate test cases. AC-18 remains PASS. No tests were repeated during this documentation phase.
