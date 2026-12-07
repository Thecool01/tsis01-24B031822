# Task #08 deployment verification

7 December 2026, UTC+5. Deployed source reported by student: `127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06`, verified as local HEAD. Student used InfinityFree File Manager; agent only inspected the public site and repository. No source edit, installation, local website suite, deployment, Word/AI-exchange work, reflection, PDF or Git release action.

## Evidence provenance

- student-uploaded-files.png and student-public-website.png are exact supplied attachment copies. Their metadata/hash checks are in release-security.json. No new screenshots were generated. File Manager's Dec7 02:57 timestamp uses UTC+5 Almaty per later student reply; it is a file modification label, not an independently timed upload event.
- browser-probe.json is the actual initial Chrome158.0.8127.108/Playwright1.62.1/Node24.22.3 headless result: ERR_NETWORK_ACCESS_DENIED before any response. The harness saved the error; it did not return a live-site PASS. access-limitations.json also records web-reader failure and curl HEAD exit56. These cannot establish a site outage or a specific provider block.
- browser-observations.json transcribes actual in-app CUA DOM/locator readouts into a compact summary; it is not a HAR. Original tool calls remain in the engineering chat. Normal HTTPS navigation rendered the actual portfolio and gained ?i=1 without challenge intervention. The in-app engine version was unavailable. Viewport overrides were reset and temporary tabs closed.
- student-manual-results.json preserves supplied Firefox161.0.1 certificate/network/performance/cookie and normal-motion observations separately. The agent did not observe that session or collect cookie values. No supplied normal-motion result is labeled reduced-motion-enabled testing.

## Executed hosted procedures

Using the documented browser viewport capability, request375×900,768×1000,1440×1000. At each width,activateEN/RU/KK;inspect lang,UTF-8,title,description,137text targets,6labels,4alts,course IDs and overflow. DOM text/label/alt consistency is summarized by FNV-1a32 plus DJB2-XOR32 over JSON ordered [key,value] arrays;this is explicitly noncryptographic,not source-byte authentication. All locale signatures and metadata matched the committed translation bundle in source-consistency.json. No replacement glyph/empty target. Actual client widths360/753/1425 reflect15px vertical scrollbars and equal scrollWidth throughout.

In each of nine cases,open Menu if applicable and click each of eight actual navigation links;record fragment and active heading. All72activations match. Keyboard-pressEnter andSpace on each of six native summaries;54category checks pass. Expand all exposes six groups and20complete descriptions in each case,without overflow. These repeated observations are not72or924independent test cases.

At requested375×900/EN,collapse categories,navigateMenu→Contact,Tab twice to LinkedIn,Shift+Tab seven times. Databases top329.66/bottom413.16,label347.66–370.16 remains below header bottom78;center hit test confirms the control,with3px solid focus. Escape closes Menu and returns its focus. This normal-motion in-app case is distinct from T7's headless reduced-motion setup and its924local observations.

Education→KK retained a visible Education section,KKlang and focused language control,but shifted section top93.890625→602.609375px. T-60 records the failed2px offset assertion;no source cause is assigned. The student subsequently reported normal language switching/no perceived jump and normal animations with reduced motion disabled. Keep both observations. The current interface cannot emulate reduced motion/DPR or perform no-JS/failure-injection tests;those outcomes are not invented.

Both exact approved Contact hrefs inspected;no profile content collected or actual destination availability claimed. Console logs contained no captured warning/error. DOM contained no collection fields,embeds or external resource URLs. Four images decoded and nine current-page resources (stylesheet,four modules,four images) were inventoried withHTTPSsame-host URLs. HTTP-root navigation ended atHTTPSroot;response codes/redirect mechanism were not exposed. These are scoped DOM observations,not a complete HTTP/network/storage inventory.

## Export and committed-source consistency

The browser's pageAssets capability exported the observed stylesheet/four images plus seven inlineSVGs to a private temporary artifact. Twelve exported items are **not twelve network requests**. asset-export-manifest.json omits private temporary prefixes. No exported bitmap is copied back over source assets.

CSS export22315bytes equals committed CSS after LF normalization,with differing raw hashes. The four exported WebPs have valid formats and identical dimensions but differing container and decodedRGB hashes. source-consistency.json preserves both comparisons. The interface does not establish raw-origin bytes versus export processing;do not assert full deployment equality or a confirmed image-source defect. Four unused960px variants and rawHTML/module bodies were not byte-compared. Locale DOM signatures,expectedt7URLs and CSS support partial consistency only.

## Focused release security

`python -X utf8 docs/evidence/t8/release-check.py` returned0. It reuses only the unchanged T6 scanner pattern expression;does not execute that old browser/recovery suite. Current15committed source entries (14runtime files plusempty.gitkeep) match checkout,allowing Git/CRLF text conversion. Eight sourceWebPs have noEXIF/XMP/IPTC;private originals remain ignored. The two commits added since T6's090012a scan baseline contain57new historical text blobs;defined credential/prohibited-path scan found no matches. Prior history evidence is reused. This is a scoped review,not exhaustive security,hosted-public-file coverage or remote-only history proof.

The source-cookie/storage search returned no matching API usage. provider-attribution.json cites official InfinityFree Admin documentation:mandatoryJS/cookie preflight uses __test and?i=1. Student __test observation and agent?i=1 URL support provider attribution;headless network denial alone does not. No cookie values,credentials or private hosting pages were accessed.

## Supplied Firefox results

Student reports valid DV wildcardinfy.click certificate:ZeroSSL ECC DV SSL CA2,rootSectigo Public Server Authentication RootE46,valid2026-11-04 to2027-02-02,SANinfy.click/*.infy.click,EC256/ECDSA-SHA256. Certificate validity/coverage is supplied evidence,not an agent-retrieved chain.

At1870×499,DPR1,asset caching disabled:Network9entries includes8HTTPSrequests and1dataURI,all displayed200;0failed/HTTP/mixed-content and no reported console errors. Performance API8navigation/resource entries,148559decoded bytes,no insecure/zero-size entries. Initial budget passes<=10requests/1048576bytes **only for that recorded viewport/DPR/load**. Network148.56kBresources,69.84kBtransferred,1.28scompletion,199msDOMContentLoaded,1.54spageLoad. Do not extrapolate to lazy-image totals,other widths/DPRs or a fresh provider-cookie jar. Old T7local219983/390677bytes are not hosted measurements.

Provider __test:Secure=false,HttpOnly=false,value omitted. Local/SessionStorage,IndexedDB and CacheStorage individually unconfirmed. Normal motion passes supplied check with reduced motion disabled;enabled behavior remainspending. Public no-JS first visit may be blocked by hostpreflight even though the authored static fallback is intact.

## Findings and pending gates

**D-01 confirmed:** blanket hosted no-cookies privacy wording conflicts with provider __test. Proposed concise English distinction is in provider-attribution.json/docs/06_deployment.md;KK/RU/EN correction and reupload require separate authorization. No source change was made. Other unresolved items:tool-driven offset versus normal manual switching,raw-origin/exported image differences,extraindex2.html/zero-byteproviderplaceholder contents,actualprofileavailability,uploadeventtime,fullstorage,enabledreducedmotion andfailure/fallback coverage.

AC-18 remainsPENDING. Twenty-one actual T-47–67 rows append to58historical rows:17scopedPASS,4FAIL (accessmethod,offsetassertion,exportequivalence,privacywording). Supplied manual evidence is categorized distinctly;unexecuted pending tests have no fabricatedPASS/FAIL row. T-67 adds the hostedAC-08 discrepancy without rewriting its earlier localPASS.

No full local suite was rerun. No hosting warning/captcha/protection was bypassed,providercookie removed,credentials exposed,or release action taken. Final working-record validation is in integrity.json. Stop for student review.
