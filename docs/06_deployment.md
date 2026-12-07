# Deployment and launch

**Current status (7 December 2026): AC-18 PASS — final hosted engineering acceptance. See the final hosted acceptance section at the end and evidence/t8/accepted/. Earlier pending/failed results below retain their original historical scope. Final documentation/reflection and release actions remain separately gated.**


## Hosting platforms (all must use HTTPS)

InfinityFree free subdomain hosting. The student performed the upload using **InfinityFree File Manager** before requesting verification. The agent did not log in to hosting, upload, modify or remove remote files. Official basis: local Lesson 14 pp.32–33 and Submission Guide pp.1–3. Tagging, reflection, final artifacts and submission remain separately authorized future work.

## Public URL

[https://nikolay-ishutin.infy.click/](https://nikolay-ishutin.infy.click/). The actual portfolio rendered and was interactive through the normal in-app browser on **7 December 2026**, checks ending at 12:13:48 UTC+5. Initial navigation ended at `/?i=1`; a normal HTTP-entry navigation ended at the canonical HTTPS root. Status codes/redirect chain and browser upgrade versus server redirect were not exposed. No challenge was solved or manipulated and no TLS checks were disabled.

The separate headless Chrome 158.0.8127.108 attempt stopped before a response with ERR_NETWORK_ACCESS_DENIED. The web reader could not access the URL, and a read-only curl HEAD attempt ended with schannel close_notify error/exit56. These are recorded access/tool limitations, not proof of a public outage. The in-app browser did successfully reach the public site. Exact underlying in-app engine version was not exposed; do not substitute the unsuccessful Chrome probe's version for it.

## Release tag

**Deployed source commit reported by the student:** `127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06`, verified as current local HEAD. It is not the future final submission commit. The student supplied this mapping; partial hosted comparison below supports it but does not establish byte equality of the complete deployment. Final submission commit and `v1.0` release selection are not completed here; no tag, commit or push was performed.

## Launch date

Deployment was already present when verification ran on **7 December 2026 (Asia/Qyzylorda, UTC+5)**. The supplied File Manager screenshot lists “Dec 7 02:57” modification times, but its timezone and actual upload event time are unknown. The student was asked for the actual upload date/time/timezone; until supplied, that field is **unconfirmed**. Do not present a file modification label or this verification time as the exact launch time.

### Uploaded structure and publication boundary

Expected runtime release from committed src: index.html; assets/styles.css, main.js, navigation.js, localization.js; content/translations.js; eight WebP variants for portrait/graduation/guitar/medals. There are 14 runtime files plus a tracked empty src/.gitkeep placeholder that is not a runtime resource. Upload contents directly into htdocs, retaining case and relative folders; no reports, university PDFs, private originals, Git data or credentials belong there.

The supplied File Manager image shows htdocs/index.html, assets/ with the four authored CSS/JS names and images/ folder, and content/ folded. It also shows **index2.html** and a zero-byte “files for your website should be uploaded here!” item, neither part of the reviewed runtime release. Their contents and public availability were not inspected. The student should confirm they are harmless provider leftovers or arrange separately authorized cleanup; no deletion was performed. The folded directories/screenshot alone do not verify every uploaded file.

## Screenshots

Two exact student attachment copies, preserved without recapture: `evidence/t8/student-uploaded-files.png` (File Manager) and `student-public-website.png` (working public English desktop view). Their dimensions/hashes/provenance are in release-security.json. They establish what is visible, not certificate details, actual launch time, all viewports, network totals or complete source equality. No additional screenshot was needed/generated.

## Checks on hosted site

| Check | Actual result | Evidence / limit |
| --- | --- | --- |
| Public HTTPS rendering | PASS — scoped browser observation | Portfolio/title/controls present in normal in-app navigation; full certificate chain/validity dates not exposed. |
| HTTP entry | PASS — final URL observation only | Final URL is HTTPS; no claim of a measured301/302 or server-enforced policy. |
| Desktop/tablet/mobile × EN/RU/KK | PASS — nine cases | Requested375×900,768×1000,1440×1000; vertical scrollbar gives actual client widths360/753/1425, with equal scrollWidth in every case. |
| Navigation | PASS —72 actual activations | All eight hashes and focused headings matched in all nine cases. This is not72 independent tests. |
| Localized content/meta/labels/alt/UTF-8 | PASS — scoped DOM consistency |137 text targets,6 labels,4 alts; three locale signatures/metadata match the committed bundle at all widths; no empty target or replacement glyph. Noncryptographic signatures do not establish source-file byte equality or fluent translation approval. |
| Subject disclosures | PASS |54 Enter/Space category checks across nine cases; bulk expansion exposes all20 descriptions; no overflow. |
| T7 focus correction / Escape | PASS — one hosted path | At requested375/EN, seven reverse tabs reach Databases fully below header with visible3px outline and center hit test; Escape returns focus to Menu. Normal in-app case differs from original reduced-motion headless test. |
| Language-position restoration | Unresolved / offset assertion FAIL | Tool-driven Education switch retained visible section/focus/lang but shifted top93.89→602.61px. Cause may involve normal-motion/tool scrolling; no source defect is assigned without independent verification. |
| Stylesheet/source consistency | Partial | Exported stylesheet equals committed CSS after LF normalization. Four exported WebPs have matching dimensions but differing byte and decoded-pixel hashes; origin-versus-export processing is unresolved. |
| Modules/images/current URLs | PASS — observed inventory/DOM | Four loaded modules, stylesheet and four decoded480px images observed; all nine current-page resource URLs HTTPS/same host. Inventory is not a cold-cache network trace; unused960px variants and raw HTML/module bytes not independently compared. |
| Approved links | PASS — href inspection only | Exact approved HTTPS GitHub/LinkedIn anchors; actual destination availability/ownership unverified, no profile data collected. |
| Console / DOM privacy boundary | PASS — limited surface | No captured in-app warning/error logs, no forms/inputs/textareas/embeds or external resource DOM URLs. No full request/storage/cookie assertion. |
| Focused committed-source/history security | PASS — scoped patterns | Two new commits/57 new historical text blobs since T6 scan; no detected credential patterns/prohibited paths;15 source entries match checkout;8 public WebPs have no EXIF/XMP/IPTC. Not exhaustive security or hosted-public-boundary proof. |
| Hosted performance / TLS details / storage / reduced motion / no-JS/failure | PENDING | Current browser interface cannot execute/measure these fully; do not copy old local PASS values into hosted acceptance. Forms/authentication N/A. |

Evidence: `evidence/t8/browser-observations.json`, browser-probe.json, access-limitations.json, source-consistency.json, asset-export-manifest.json and release-security.json; detailed procedures/limits in VALIDATION.md. New rows append to tests.csv; prior executions remain unchanged.

### AC-18 and performance status

**AC-18 remains PENDING.** Live rendering and DOM checks are successful subsets, but required certificate/network/asset availability, hosted privacy and external-link checks are incomplete. No broad “all hosted tests passed” claim is made.

Budget remains at most10 authored first-party requests/1048576 decoded bytes, with host-added resources reported separately. Current asset inventory contains nine resources plus the document; this does **not** establish actual initial request count or decoded bytes and misses possible earlier provider resources. Historical T7 local results (10requests/219983bytes DPR1;390677bytes DPR2) remain local only. The in-app export's sizes are not transfer measurements. Initial `?i=1` was observed; no provider cookie/script name or redirect mechanism is inferred without evidence. Authored source contains no persistence/tracking; actual provider cookies/storage still need review against public privacy wording.

## Hosting limitations

Automated headless/raw HTTP tools did not receive a usable response in this environment. Normal in-app access succeeded, so this is not established as an InfinityFree-specific blocking policy. No protection, browser warning or challenge was bypassed. In-app inspection provides DOM/computed styles/asset inventory/export and console logs, but not full TLS, HTTP response headers/statuses, Performance API, cookie jar/HttpOnly/storage, media/DPR emulation or network failure/no-JS controls. API attempts using Performance/BigInt were inspection-scope failures, not authored-site errors. Raw module/content equality and all resource budgets remain unverified.

### Remaining release risks and requested student verification

Confirm actual upload date/time/timezone; verify certificate issuer/validity dates, HTTP→HTTPS policy and cold-cache DevTools Network/Console (status/MIME/mixed content/errors, request and decoded-byte totals, authored/provider separation); inspect cookie/storage names and security flags without sharing values. Check normal/reduced motion and no-JS/failure fallback on the host; confirm both profile links reach intended destinations. While viewing Education, change locale and report whether the section jumps; compare raw downloaded hosted WebPs against the committed originals to distinguish origin changes from asset export processing. Confirm/remove harmless extra htdocs files only with appropriate authorization. These manual results have not been supplied as of this record.

No source edit, redesign, dependency, full local suite, Word/AI-exchange update, reflection, final PDF, commit/push/tag or new deployment was performed. Stop for student review; final launch/submission acceptance is incomplete.

## Subsequent student Firefox verification (7 December 2026)

These are **student-supplied manual results**, not an agent-observed Firefox session. Raw numeric/metadata fields and provenance are saved in evidence/t8/student-manual-results.json. The student confirms UTC+5 Almaty for the screenshot context. Thus the visible file timestamp is7December02:57UTC+5; the exact upload event itself is not independently timed.

Firefox161.0.1,1870×499CSSpx,DPR1: the student reports normal Education language switching, with no perceived jump. This differs from the tool-driven508.72px offset observation; both are retained, with no confirmed source fault assigned. Normal animations worked while reduced motion was **disabled**. This does not verify hosted reduced-motion-enabled behavior.

The student inspected a DV certificate for infy.click with SANs infy.click and *.infy.click, issuer ZeroSSL GmbH / ZeroSSL ECC DV SSL CA2, root Sectigo Public Server Authentication RootE46, EC256/ECDSA-SHA256, valid2026-11-04 00:00:00GMT through2027-02-02 23:59:59GMT. Reported validity covers7December2026 and this one-label subdomain; this is a supplied certificate-viewer result, not an independently retrieved chain.

With asset caching disabled, Firefox Network showed9entries:8HTTPS requests plus1data URI, all displayed status200;0failed requests,0HTTP resources, no mixed content and no reported console errors. CSS/JS versions were t7-20261207. Performance API navigation/resources:8entries,148559decoded bytes, no zero-size/insecure entries. Network panel:148.56kB resource size,69.84kB transferred,1.28s completion,199ms DOMContentLoaded and1.54s page load. The reported **initial** load passes the10-request/1048576-byte budget at that viewport/DPR. It does not establish all-image totals, other viewports/DPRs or a fresh cookie-jar/provider-preflight load.

### Provider cookie attribution and confirmed privacy discrepancy D-01

The student reports __test on nikolay-ishutin.infy.click, Secure=false,HttpOnly=false; its value was intentionally not collected. The authored source has no cookie/storage API writes. [InfinityFree's official browser-security documentation](https://forum.infinityfree.com/t/browser-security-system-features-and-limitations/49353) describes a mandatory JavaScript/cookie preflight using __test and sometimes ?i=1, consistent with the observed cookie/query. Its [Admin cookie explanation](https://forum.infinityfree.com/t/what-is-the-test-cookie/49295) also attributes the cookie to browser verification. This supports provider attribution, without assigning the headless network-denied error to the host or pretending its preflight headers were captured.

**D-01 (medium):** the hosted privacy paragraph's blanket no-cookies statement is now inaccurate for actual hosting behavior. Authored portfolio code still sets none. A focused, separately approved trilingual correction should distinguish authored behavior from the provider verification cookie; proposed English clause: “The portfolio code uses no collection forms, analytics, tracking or browser storage. InfinityFree's hosting security system sets a __test cookie to verify browser access.” No source/inventory edit or reupload is authorized by this verification request. The provider's flags and mandatory JS/cookie preflight remain hosting limitations; do not remove/bypass the cookie or infer authored authentication exposure. A new hosted visitor's no-JS access cannot be guaranteed even though the local complete English fallback remains valid.

Local Storage,Session Storage,IndexedDB and Cache Storage remain individually unconfirmed. Also pending: reduced-motion-enabled hosted behavior, failure injection/no-JS under provider constraints, raw origin image/source equality, both actual external-profile destinations, upload event time and extra htdocs file review. **AC-18 remains PENDING** despite successful partial agent and manual checks. Earlier pending notes above describe what was unavailable to the agent; this later section adds supplied evidence without retroactively changing those observations.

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

Final documentation preparation: student approves the hosted candidate and AC-18 PASS. The complete556-word reflection is in docs/07_reflection.md and the local main report. Deployment date remains7December2026 with exact final upload time unconfirmed. Original baseline127ec10 plus working privacy/filename corrections is not the future final submission SHA. Plannedv1.0 is not created. See submission/README.md for missing exports, PPTX, final review and form/release gates; no deployment or investigation was repeated.
