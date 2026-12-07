# AI workflow and agentic review

## Context given to the agent

Task #07 Phase 1, 7 December 2026, Asia/Qyzylorda (UTC+5). Reviewed baseline: **2033909da76e27c00f2de7e02cbbf6ac7b22ba44**. The first review was read-only; the student's subsequent explicit decisions authorize only focused F-01/F-03 corrections, new T7 evidence and the listed working documentation. No Task #07 Word/AI-exchange documentation phase, commit or deployment is authorized.

Context inspected: AGENTS, README, LICENSES, requirements.csv, design/testing documents and tests.csv; all six current authored source files; ten numbered AI files; relevant T4–T6 scripts, results and original-output evidence. Official basis: local Lesson 14 pp.30–31 (six meaningful exchanges across the six stages, contextual prompts, agentic review, student verification and decisions) and Submission Guide pp.2–3 (exact working paths/schema and the five-column decision table). Private official PDFs remain local. Existing evidence was reused; only affected cases were executed again.

The implementation is a single static HTML/CSS/vanilla-JS portfolio, eight sections and kk/ru/en, with approved local images and no runtime packages, backend, forms, authentication, tracking or persistence. Review covered FR/NFR/AC traceability, security/privacy, keyboard accessibility, responsive/localized content, fallback, performance, maintainability, repository consistency and static-hosting readiness. No critical/high-severity defect was confirmed. Local results are distinct from hosted acceptance and fluent human translation review.

## Review findings

F-series IDs identify engineering findings; R-series IDs below identify historical recommendation decisions. They are not interchangeable. The earlier read-only chat called its three findings R-01–03; this document uses the student's definitive F-01–03 identifiers.

| Finding | Severity / criterion | Student decision | Evidence, correction and verification |
| --- | --- | --- | --- |
| F-01 — Sticky header obscures a reverse-keyboard-focused disclosure | Medium, confirmed in scoped Chrome; NFR-03 / AC-16 | Accepted; correct if reproduced | Baseline styles.css:41 reserves anchor clearance only for sections/main; sticky header at :47. Reconfirmed before any source correction in t7/before.json, T-41: Databases label y=18.27–40.77 is covered by header y=8–78, with three failed hit tests. Final styles.css:42–43 adds measured scroll margins only to main-content links/buttons/summaries, retaining the original section/main anchor inset. T-41/42/43 final PASS in after-run-02.json; exact procedures below. |
| F-02 — Exchange #01 is an empty template | Low, evidence limitation; official T7 transcript requirement, no website AC | Acknowledged limitation; do not reconstruct | ai/exchange-01.md:1–21 contains empty date/tool/model/prompt/response fields. Original file unchanged and excluded from substantive count. Nine substantive records still exceed six; missing Task #01 transcript remains a gap. |
| F-03 — Guitar image overstates its responsive slot | Low, efficiency improvement; NFR-06 / AC-19 | Accepted | index.html:171 originally declared 100vw/480px, although CSS widths are 84/104/116px. before.json T-45 selected 960px at DPR2 at all three widths. Corrected sizes to `(max-width: 767px) 84px, (max-width: 1199px) 104px, 116px`. after-run-01.json T-45 and final after-run-03.json T-46 confirm 480px selection at DPR1/2. All eight image files unchanged. |

### Student observation and reproducible F-01 procedure

The student reports following the suggested keyboard procedure and **observing no sticky-header overlap**. Browser/version, viewport, motion settings and recording for that manual check were not supplied. The agent does not claim the student reproduced F-01 or independently verified the correction.

The agent reconfirmed the exact original conditions before editing source: existing Chrome 158.0.8127.108, Playwright 1.62.1, Windows, headless, 375×900, DPR1, English, reduced motion, current local source route-served at a synthetic origin. Procedure: Menu → Contact → Tab twice to LinkedIn → Shift+Tab seven times. The focused control is Databases (g2). Its focus outline existed, but its label was behind the header; center-label hit testing returned the header. The saved before.json preserves the discrepancy without generalizing the headless observation to the student's environment.

Final regression uses actual viewport containment, geometric header intersection and three point hit tests on every focused control, as well as outline checks. The fixed skip link deliberately paints above the header; successful hit tests distinguish it from an obscured element. Eighteen width/locale/category-state cases each traverse forwards and backwards with the disclosure menu open at mobile/tablet widths. The original closed-menu reproduction is also retained. These focused checks are not comprehensive accessibility certification.

### Minimal corrections, intermediate failures and trade-offs

The first attempted F-01 correction moved the inset to root scroll-padding. It fixed the original reproduction but failed locale-position restoration (T-43); this source attempt was removed. Its actual results remain in after-run-01.json. That run also preserves a T-42 harness failure: a geometry-only assertion incorrectly treated the higher-layer skip link as obscured even though its hit tests succeeded. The assertion now records geometric intersection separately from actual occlusion. Neither failure is silently removed or recast as a passing result.

The final correction retains section/main anchor scroll margins and adds scroll-margin-top using the same measured --header-offset to `main :is(a, button, summary)`, plus 12px bottom clearance. No navigation algorithm, focus handler, history operation, localization data, card layout or motion parameter changed. The trade-off is extra scroll clearance for content controls; T-43 checks guard against double anchor offsets and language-position drift. CSS/module references advance together to `t7-20261207` (five references), so a refreshed document requests the coherent candidate.

F-03 uses existing image candidates only. The selected 480px guitar provides at least 480 physical pixels for a maximum 232px DPR2 requirement, without modifying CSS dimensions, aspect ratio, encoding or image content. At DPR2 it saves 70,390 image bytes versus the former 108,930-byte 960px candidate. No subjective student image-quality acceptance is claimed. Accurate sizes must be kept synchronized if future CSS widths change.

## Historical recommendation decisions

The following classifications and reasons were explicitly confirmed by the student in the current request. Historical records and commits establish the actual suggestions, resulting implementation and prior feedback; they are not treated as five verbatim historical decision statements. No decision is inferred on the student's behalf, and no missing transcript is fabricated. Evidence file paths are repository-relative; line numbers refer to the current unchanged exchange files.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Six-file architecture: HTML, CSS, bootstrap, navigation, localization and translation data | accepted | Simple separation of responsibilities, maintainability and suitability for static hosting. | exchange-03.md:329 records the proposal; exchange-04.md:32 explicitly provisionally accepts the architecture. Design ADR-01/02 in fe5ce71f004e9c523d94f64f086d31f6c9571e09; implementation in 090012aeeeb36bf86fc8833980fbb14ec61a3b6c and reviewed baseline. T6 source/results and current six-file architecture confirm the result. |
| R-02 | Centralized translations with English fallback | accepted | Consistent multilingual content and graceful failure. | exchange-03.md:329 explicitly records centralized translations with HTML fallback; exchange-04.md:32 accepts architecture. Design ADR-02; src/assets/localization.js and complete src/index.html; 090012aeeeb36bf86fc8833980fbb14ec61a3b6c. T6 T-25/T-26 and chrome/edge browser-results.json establish scoped failure/no-JS behavior; T7 T-24 rerun checks affected progressive fallback. |
| R-03 | Coherent asset versioning | accepted | Prevents incompatible cached resource combinations. | exchange-09.md:192 proposes versioning after a controlled mixed old/new reproduction; exchange-10.md:33 records acceptance of previous layout/content. Versioned imports are present in 090012aeeeb36bf86fc8833980fbb14ec61a3b6c and baseline 2033909da76e27c00f2de7e02cbbf6ac7b22ba44. t5-refinement/before-browser.json and VALIDATION.md document reproduction; T7 source checks confirm all five current references match. The student's actual historical cache was not inspected. |
| R-04 | Initial typography and card composition | corrected | The initial generated layout contained excessive whitespace, inconsistent typography and stretched cards. Student feedback led to corrections. | exchange-07.md:34 records student visual problems; :296 records 93.6px hero / 12px navigation / 13.92px descriptions and the correction; :344 records 64px hero / 16px body. Immutable t4-first-output/src/assets/styles.css and t4-refinement/VALIDATION.md preserve original/result evidence. Final refinements are in 090012aeeeb36bf86fc8833980fbb14ec61a3b6c. |
| R-05 | Conventional portfolio layout | rejected | The student preferred an original Dark Bento Grid reflecting personal visual preferences. The underlying architecture was retained. | exchange-03.md records the initial proposal. exchange-04.md:32 accepts its architecture while :46 explicitly instructs replacement of the conventional layout with Dark Bento. ADR-04 and final wireframes in fe5ce71f004e9c523d94f64f086d31f6c9571e09 show the selected result. This is a visual-preference rejection, not an architecture or security failure. |

Three accepted, one corrected and one rejected decision are now supported. Assistant rejection of low-contrast palette combinations is not counted as an additional student rejection. Historical transcripts remain unchanged.

## AI workflow coverage assessment

| Required stage | Existing substantive records |
| --- | --- |
| Planning | #02 content/privacy; #03 architecture/design |
| Implementation | #06 initial source; #08 localization/photo integration |
| Testing | #06–10, with scoped commands/results and retained failed attempts |
| Debugging | #06 implementation fixes; #07 harness/UI issues; #09 mixed assets; #10 test/security recovery |
| Refactoring | #07 compact disclosures/type/card composition; #09 image/CSS composition |
| Review | #05 diagram verification; #07 feedback review; #10 quality/security |

There are ten numbered files but **nine substantive exchanges (#02–10)**; #01 is an unchanged empty template. The existing nine cover all six stages and exceed the six-exchange minimum. #02–05 mark model unknown; #06–10 record gpt-6.1-sol with recorded effort/provenance. Privacy redactions are declared in place. This assessment inspected saved records and their repository evidence; original-chat authenticity was not independently re-audited. No new exchange, Word section or transcript was created during this phase. This substantive T7 work will require genuine transcript preservation in a later explicitly authorized documentation phase.

## Actual verification and remaining release risks

Focused scripts/results, exact reproduction, commands, environments, intermediate failures, source/image hashes and final outcomes are in `evidence/t7/VALIDATION.md` and its referenced JSON. Tests.csv appends executions; all 45 pre-existing T6 execution rows and all older evidence are preserved. Earlier PASS results retain their original narrower assertions and are not rewritten as proof of the stronger T7 focus checks. No full-suite rerun or new screenshot was needed.

The local regression does not supersede release gates: AC-18/hosted HTTPS remains pending until separately authorized Task #08, including TLS/redirects, case-sensitive paths/module MIME types, external profile availability, host-added resources/storage and actual mobile/desktop multilingual behavior. Human translation review, broader devices/zoom/assistive technology, Safari and comprehensive security remain unverified. The historical SVG heading limitation is unchanged. Earlier security/history recovery evidence has its original scope/date; current release/staged-history review is still needed before an authorized release. Deployment/submission metadata and genuine teacher checkpoints remain incomplete; no teacher acceptance or deadline extension is inferred.

Stop for student review. No commit, push, tag, deploy, Task #08, Word report update or AI-exchange edit is included.

## Final documentation reconciliation — 7 December 2026

Current completion record: Task7 findings/decisions and original evidence remain unchanged. AC-18 is now PASS under Task8 evidence/t8/accepted/acceptance-decision.json. After actual save and verification, exchanges02–18 provide17 substantive Markdown records; exchange01 remains an empty template and excluded. The original Word exchange01 section is preserved with its separate provenance limitation. New Task8 records cover deployment testing, privacy correction, debugging, release assessment, filename refactoring and acceptance. No administrative report/reflection-writing exchange is counted. Earlier source references are historical; current module names end in -t8.js except navigation.js.
