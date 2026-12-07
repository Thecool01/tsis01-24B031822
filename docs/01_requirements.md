# Requirements baseline

## Project overview and review status

Proposed baseline for an original KBTU student personal portfolio, prepared for Task #01 only. The website, its content, tests and deployment are not implemented. Human review and Teacher Checkpoint #01 approval are pending; no teacher feedback or approval is claimed. All backlog work beyond this documentation draft is planned.

The proposed solution is a single-page static website for Kazakh (kk), Russian (ru) and English (en), using semantic HTML5, CSS3 and vanilla JavaScript. Content and presentation will be separated where practical. No personal biography, skills, projects, achievements or future plans have been supplied or verified. Task #02 must obtain truthful, student-approved content before publication; this baseline defines behavior without inventing that content.

Requirement origin labels used here:

- **Mandatory:** requirements stated in the official lecture (L) or Submission Guide (G).
- **User scope:** this Task #01 request, including at least 10 FR and seven NFR, four editable files and no implementation.
- **Proposed:** engineering choices and measurable targets awaiting human/teacher review. They are not university thresholds.

## Target audience

Recruiters and professional visitors need a concise account of education and evidence of work. University teachers need accurate academic context and verifiable engineering evidence in the repository. Students and peers need understandable learning interests and safe contact links. Visitors may use a keyboard, assistive technology, mobile screens, or any of the three required languages. These audience choices are proposed; the three languages and desktop/mobile support are mandatory (L pp. 7, 34-35).

## User goals

Visitors should be able to identify the student, understand education and completed learning, inspect truthful activities and project evidence, learn future plans, and choose a safe professional contact route. They should reach every section, change language without losing the current section, and understand the privacy boundary. The student should maintain consistent translations without unnecessary packages or duplication. The teacher should trace requirements to stories, criteria, later tests and actual evidence.

## Scope

### Planned product functions

| Requirement | Content or behavior | Required marker | Origin |
| --- | --- | --- | --- |
| FR-01 | Short, student-approved personal introduction | `data-section="intro"` | L p. 34; G p. 3 |
| FR-02 | KBTU education, verified major and previous high school | `data-section="education"` | L pp. 10, 34; G p. 3 |
| FR-03 | Approved completed subjects or selected learning portfolio with accurate descriptions | `data-section="subjects"` | L p. 34; G p. 3 |
| FR-04 | Truthful hobbies, achievements and extracurricular activities | `data-section="activities"` | L p. 34; G p. 3 |
| FR-05 | Verified projects or evidence of technical skills; safe public links only | `data-section="projects"` | L p. 35; G p. 3 |
| FR-06 | Student-approved future study or career plans | `data-section="plans"` | L p. 35; G p. 3 |
| FR-07 | At least one student-approved HTTPS professional contact/profile link | `data-section="contact"` | L pp. 21, 35; G p. 3; HTTPS link choice proposed |
| FR-08 | Short privacy statement reflecting actual publication and data handling | `data-section="privacy"` | L p. 35; G p. 3 |
| FR-09 | Accessible navigation to all eight sections | Eight stable section targets | L p. 35; G p. 3 |
| FR-10 | Complete kk/ru/en switching on every main page | `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` | L pp. 26-27; G p. 3 |

If language controls are placed in a mobile menu, the menu button must have `data-testid="menu"`. Every language selection must update `<html lang>` to exactly `kk`, `ru` or `en`. Essential content, navigation, buttons, applicable validation messages and metadata must be localized. A single-page structure, initial language and storage policy remain proposed, while the markers and complete language coverage are mandatory.

### Current authorized work

Only `docs/01_requirements.md`, `docs/requirements.csv`, `README.md` and `AGENTS.md` may change. This task prepares the baseline, backlog, future verification plan and repository instructions. Do not modify `src/`, other documentation, `submission.json`, AI records or course materials; do not install dependencies, generate diagrams or submission artifacts, commit, push or deploy. Later-task entries below are obligations to plan for, not authorization to execute them now.

### Assignment analysis: all eight assessed tasks

The official task list is L p. 17. Working-source destinations follow G pp. 1-3.

| Task | Mandatory deliverables and minimums | Sources |
| --- | --- | --- |
| T1 Requirements baseline and Agile plan | Audience, goals, scope, constraints, risks, exclusions; at least 8 FR, 6 NFR and 6 US with Given / When / Then AC; stable IDs; prioritized backlog; at least two iterations; actual changes after supervision. This user requests 10 FR and seven NFR. Sources: `docs/01_requirements.md`, `docs/requirements.csv`. | L pp. 18-19; G pp. 1-2 |
| T2 Content, privacy and ethical review | Inventory in all three languages; source/owner of every reused item; public/private/omitted classification; permission for others' details/images; short risk assessment of oversharing, copyright, false claims, generated-text bias and account security; safe contact method. Sources: `docs/02_content_privacy.md`, `LICENSES.md`. | L pp. 20-21; G pp. 1, 3 |
| T3 Software design and UML models | Sitemap; desktop and mobile low-fidelity wireframes; one use-case OR sequence diagram AND one component OR class diagram, in editable Mermaid/PlantUML; architecture, structure, navigation, language switching and storage explanation; at least two design decisions with trade-offs; reuse attribution. Sources: `docs/03_design.md`, `docs/diagrams/`, `LICENSES.md`. | L pp. 22-23; G pp. 1, 3 |
| T4 Vibe-coded implementation | AI-generated first version based on requirements/design; exact initial prompt and first usable output saved in `docs/evidence/`; semantic HTML, maintainable CSS, appropriate JS/PHP; content/presentation separation where practical; meaningful commits; README and agent instructions; inspect code/dependencies and remove unused code, placeholders, false claims, secrets and unnecessary packages. Website source in `src/`. | L pp. 24-25; G pp. 1, 3 |
| T5 Multilingual and accessible experience | Complete kk/ru/en essential content, UI, metadata and applicable validation; switch on every main page; consistent terminology; correct HTML language and UTF-8; student-reviewed translations; verify Kazakh/Cyrillic on deployment; accessible responsive navigation/titles/alt text and browser markers. | L pp. 7, 26-27, 34-35; G p. 3 |
| T6 Testing, security and quality improvement | Every AC mapped to test and result; at least 12 executed tests across navigation, languages, responsive layouts, links, forms, accessibility, browser compatibility, errors and hosted site; suitable automation; manual testing with at least one other person; evidence, defects and corrections; HTTPS, validation, secrets, authentication if used, graceful failure and source backup assessment. Sources: `docs/04_testing.md`, `docs/tests.csv`, `docs/evidence/`. | L pp. 28-29; G pp. 1-3 |
| T7 Repository, AI workflow and agentic review | At least six real AI exchanges spanning planning, implementation, testing, debugging, refactoring and review; exact prompts and complete responses plus evaluation; tool/date/model when visible; context from requirements/map/constraints/files; human-verified agent review of requirements/security/accessibility/maintainability; at least three accepted, one corrected and one rejected suggestion with reasons/evidence. Sources: `ai/exchange-NN.md`, `docs/05_ai_review.md`, later `submission/03_AI_Evidence.pdf`. | L pp. 30-31, 44, 48; G pp. 1-3 |
| T8 Deployment, launch evidence and reflection | Free InfinityFree subdomain and HTTPS hosting; upload release via File Manager/FTP; re-test all languages, paths, assets, applicable forms and mobile layouts; final `v1.0` release; URL, commit, launch date, screenshots and limitations; 400-600 word reflection; final package and form. Sources: `docs/06_deployment.md`, `docs/07_reflection.md`, `submission/`, `submission.json`. | L pp. 12-16, 32-33, 43-45; G pp. 1-3 |

### Final repository and submission obligations (future work)

Preserve exact case-sensitive template paths (G p. 1). `src/` must contain the website files as uploaded to `htdocs`. Keep `docs/01_requirements.md` through `docs/08_checkpoints.md`, both CSV files, editable diagram sources, evidence, at least six AI exchanges, README, AGENTS, LICENSES and `submission.json` with its original keys. Do not publish the university PDFs.

All five final files belong in `submission/`: `01_Report.pdf`, `02_Source.txt` (repository and vibe-platform links), `03_AI_Evidence.pdf`, `04_Demo.txt` and `05_presentation.pptx`. The report covers requirements, backlog, ethics, decisions/diagrams, traceability, tests, launch and reflection; AI evidence contains exact prompts, complete responses and evaluation. Markdown/CSV working sources and generated PDFs must agree (L pp. 43-45; G pp. 1-3).

Keep the GitHub repository public from the start through the end of the course, use meaningful incremental commits, and ultimately tag/push `v1.0`. Submit one Microsoft Forms response using the link in MS Teams, with student ID, full name, group, website/repository URLs and the full 40-character SHA resolved from `v1.0`; attach completed `submission.json`. Only the submitted commit is graded. Future commands from G p. 1 are `git tag v1.0`, `git push origin v1.0`, and `git rev-parse v1.0`; none is authorized to run in this Task #01. No authentication is planned, so test credentials should be marked not required and never committed.

The guide deadline is **6 December 2026, 23:59 (UTC+5)**; L p. 52 shows 23:59:59. Plan to submit before the earlier 23:59 cutoff. L p. 53 warns of rejection for incorrect format or incomplete work and no resubmission. These are source deadlines, not a claim that submission has occurred.

## Constraints

- Mandatory: original individual work; the student remains responsible for every requirement, claim, decision and line. Similar copied sites risk course failure (L p. 9; G p. 4).
- Mandatory: kk/ru/en and functional desktop/mobile experience; HTTPS public hosting/URLs/assets; no broken essential links, missing files or insecure HTTP assets. Every page needs UTF-8, viewport metadata and a meaningful title; every image needs an alt attribute; no horizontal scrolling at 375 px (L pp. 7, 26-27, 35, 50; G p. 3).
- Mandatory: InfinityFree hosting/free subdomain, no purchase of hosting/domain or AI-platform subscriptions (L pp. 12, 32, 47). Current account readiness and service behavior are unverified.
- Mandatory: exact six-column UTF-8 requirements CSV, stable IDs, valid traceability and prescribed artifact paths (G pp. 1-2).
- User scope: only four documentation files, Task #01 only, no commits or deployment now.
- Proposed: static HTML/CSS/vanilla JS, no framework/build step/runtime packages, no backend/database/authentication/contact form/analytics/cookies/browser persistence; HTTPS professional-profile contact link. Runtime behavior and tooling require later review.
- Proposed verification targets: widths 375, 768 and 1440 px; keyboard/focus checks; contrast at least 4.5:1 for normal and 3:1 for large text; at most 1 MiB of authored first-load assets and 10 first-party requests. Only the 375 px no-scroll rule is an explicit university numeric browser threshold; the other numbers are project proposals.

## Risks

| Risk or grading issue | Mitigation and review owner |
| --- | --- |
| Incorrect submission format, wrong SHA, missing final files or late form | Student checks G pp. 1-3 before final release; verify SHA/tag/artifacts agree and submit before the guide deadline. |
| Missing biography, major, school, activities, projects or plans | Obtain truthful approved content in T2; never fill gaps with invented achievements. Ask teacher how to represent genuinely absent categories without false claims. |
| Private data or university materials leak through commits | Student reviews content, staged diff and history; keep original PDFs local and excluded. Existing `.gitignore` is untracked and needs separate human review/authorization; this task must not edit or stage it. Do not assume local ignore status proves history is safe. |
| Incomplete translations or lost navigation state | Establish key parity, human language review and all three language-switch tests at every main page in iteration 2. |
| Single-page layout breaks the grader's selectors/mobile assumptions | Preserve exact markers and `<html lang>` updates; test a 375 px viewport and both menu states if a menu is used. |
| No-form scope conflicts with the lecture's forms test category | Ask teacher whether a documented no-form applicability assessment is sufficient; do not fabricate form test passes or add a form without approval. Same principle for optional authentication. |
| Weak or fabricated engineering evidence | Preserve real transcript promptly; later execute every AC test, manual session and review decision. Do not invent a corrected/rejected suggestion just to meet a quota. |
| Codex has no public vibe-project URL | Ask teacher what truthful value/link belongs in `vibe_project_url` and `submission/02_Source.txt`; leave submission fields untouched now. |
| HTTPS provisioning or InfinityFree limitations delay launch/browser automation | Schedule hosting readiness early after approval; test the actual HTTPS host and document observed limits; no unsupported availability claims. |
| Provisional performance/accessibility targets prove unsuitable | Review thresholds at Checkpoint #01; revise explicitly with rationale rather than mislabeling them as university requirements. |
| Configured workspace points to missing `tsis01-StudentID` | Actual template is in `tsis01-24B031822`; use the verified repository, preserve its name and request updated workspace configuration separately if needed. |

## Exclusions

No authentication, private content, backend, database, collection form, analytics, tracking, cookies or language persistence is proposed. No purchased host/domain/subscription, unnecessary dependencies, additional languages, fabricated personal claims or copied design/content. Authentication and animations are optional in the lecture; excluding them is a proposed scope decision, not an assignment prohibition (L pp. 8, 11, 13).

Private photos and sensitive material are omitted entirely because the proposed site has no access-control system. Professional profile links must be approved for public use. University PDFs, materials from login-protected areas, home addresses, phone numbers, grades, credentials and private documents must never enter public source/history.

## Backlog and iterations

`docs/requirements.csv` is the machine-readable requirement baseline: 10 FR, seven NFR, 17 US and 20 AC. Root FR/NFR rows have empty parents; US rows reference one root; AC rows reference one US. Priorities are `high` (required for the planned release) and `medium` (planned measurable engineering quality). Iterations are `1` or `2`. Children inherit the root priority and iteration. An iteration denotes planned delivery, not completion; privacy and security apply throughout even when final acceptance is assigned later.

The table is ordered for execution inside each iteration. Every root requirement has exactly one primary backlog row; stories/criteria inherit that mapping. Process rows have no root requirement and still constitute mandatory engineering deliverables. No work item is marked completed; B-01 is a draft pending human/teacher review.

| Item | Priority | Iteration | Root requirements | Planned deliverable | Status |
| --- | --- | --- | --- | --- | --- |
| B-01 | high | 1 | - | Review this baseline, CSV and agent instructions; prepare Checkpoint #01 | Draft; approval pending |
| B-02 | high | 1 | NFR-04 | Student-approved content/privacy inventory, permission decisions and safe-contact plan (T2) | Planned |
| B-03 | high | 1 | - | Sitemap, both wireframes, two editable UML diagrams, architecture and two trade-offs; Checkpoint #02 (T3) | Planned |
| B-04 | high | 1 | FR-01 | Truthful introduction and intro marker | Planned |
| B-05 | high | 1 | FR-02 | Verified education section and marker | Planned |
| B-06 | high | 1 | FR-03 | Approved subjects and descriptions | Planned |
| B-07 | high | 1 | FR-04 | Approved hobbies, achievements and activities | Planned |
| B-08 | high | 1 | FR-05 | Verified project/skills evidence and safe links | Planned |
| B-09 | high | 1 | FR-06 | Approved future plans | Planned |
| B-10 | high | 1 | FR-07 | Approved professional HTTPS contact link | Planned |
| B-11 | high | 1 | FR-08 | Accurate short privacy statement | Planned |
| B-12 | high | 1 | FR-09, NFR-02 | Usable navigation to eight marked sections | Planned |
| B-13 | medium | 1 | NFR-07 | Separate content/presentation, locale structure and reproducible local workflow | Planned |
| B-14 | high | 1 | - | First usable prototype, exact initial implementation prompt/output, meaningful reviewed commits; Checkpoint #03 (T4) | Planned |
| B-15 | high | 2 | FR-10 | All kk/ru/en content, controls, localized metadata and correct HTML language | Planned |
| B-16 | high | 2 | NFR-01 | Responsive layouts including no overflow at 375 px | Planned |
| B-17 | high | 2 | NFR-03 | Semantic structure, keyboard/focus, alt text and contrast verification | Planned |
| B-18 | high | 2 | NFR-05 | HTTPS, safe rendering, no secrets, no missing assets or broken essential links | Planned |
| B-19 | medium | 2 | NFR-06 | Measure and meet reviewed payload/request budgets | Planned |
| B-20 | high | 2 | - | Trace every AC to real tests; at least 12 executed tests, all 20 planned AC covered, cross-browser/error/deployed checks, one other manual tester and corrections (T6) | Planned |
| B-21 | high | 2 | - | At least six genuine AI exchanges across stages; human-verified review with 3 accepted/1 corrected/1 rejected decisions; Checkpoint #04 (T7) | Planned |
| B-22 | high | 2 | - | InfinityFree HTTPS launch, hosted checks, screenshots, final commit/tag, backup, limitations; Checkpoint #05 (T8) | Planned |
| B-23 | high | 2 | - | 400-600 word reflection, five final files, matching working sources/PDFs, completed JSON and Forms submission | Planned |

**Iteration 1 objective:** agree the baseline, obtain approved content, design the solution and build a truthful first prototype after the relevant reviews. Expected outputs are reviewed requirements; later T2/T3 sources; approved content structure; first usable source/navigation; initial generation evidence; and maintainable locale scaffolding. Initial content may use a student-approved language; complete three-language acceptance is planned for iteration 2. This Task #01 produces only the B-01 documentation draft.

**Iteration 2 objective:** complete the three-language accessible responsive experience and demonstrate release quality. Expected outputs are tested source, completed translation review, traceable real test evidence, security/agentic review corrections, supervised launch evidence, final release and submission package. Recheck iteration 1 criteria after localization/deployment to catch regressions. Dates and effort estimates await student availability and checkpoint scheduling; no past work or velocity is invented.

### Planned verification and traceability

All methods below are plans, not executed website tests. Later `docs/tests.csv` must keep its exact existing header and map every AC to at least one real test/result. There are 20 planned criteria, so the future evidence must cover all 20 even though the official minimum is 12 executed tests. Multiple checks can be grouped only if each criterion's evidence remains explicit. Record actual failures and fixes, not only passes.

| Root | Story | Acceptance criteria | Planned method |
| --- | --- | --- | --- |
| FR-01 | US-01 | AC-01 | Compare intro text against student-approved inventory; inspect marker in browser |
| FR-02 | US-02 | AC-02 | Compare KBTU/major/high-school content against approved inventory; no private documents in evidence |
| FR-03 | US-03 | AC-03 | Compare selected completed subjects and descriptions against approved inventory |
| FR-04 | US-04 | AC-04 | Student confirms activity categories and truthful descriptions; inspect marker |
| FR-05 | US-05 | AC-05 | Verify approved project/skills evidence and manually open permitted HTTPS links |
| FR-06 | US-06 | AC-06 | Student reviews planned study/career wording and displayed section |
| FR-07 | US-07 | AC-07 | Inspect safe contact destination, accessible link text and actual destination |
| FR-08 | US-08 | AC-08 | Compare privacy statement against network/storage/content audit |
| FR-09 | US-09 | AC-09 | Browser test of all eight navigation destinations, keyboard and mobile menu if applicable |
| FR-10 | US-10 | AC-10, AC-11, AC-12, AC-13 | Playwright proposed for each language/control/lang/state/metadata; student reviews translation quality and character rendering |
| NFR-01 | US-11 | AC-14 | Browser viewport/overflow assertions and manual layout checks at 375/768/1440 px |
| NFR-02 | US-12 | AC-15 | Count navigation activations; one other person finds education/projects/contact without instructions |
| NFR-03 | US-13 | AC-16 | Semantic/alt inspection, full keyboard walkthrough and measured contrast; do not claim full WCAG certification |
| NFR-04 | US-14 | AC-17 | Student content/privacy classification review; source/history review; browser cookies/storage/network inspection |
| NFR-05 | US-15 | AC-18 | Hosted HTTPS/link/asset/console checks, secrets review and code inspection of safe text rendering |
| NFR-06 | US-16 | AC-19 | Sum authored first-load asset sizes and count first-party requests with cache disabled; record environment |
| NFR-07 | US-17 | AC-20 | Review separation/key parity and make a temporary approved-content edit without CSS/layout changes; revert trial edit |

Additional future tests must address Chromium and Firefox (proposed compatibility targets), missing/failed resources and graceful failure, backup/recovery, all deployed languages and mobile layouts. Record the no-form and no-authentication applicability assessment with teacher guidance; it is not an executed PASS. No `docs/tests.csv` rows are populated during Task #01.

## Assumptions and unresolved questions

1. Human/teacher acceptance of the single-page HTML/CSS/vanilla JS architecture, no backend/database/auth/form/storage, profile-link contact, Playwright proposal and quality budgets is pending. InfinityFree is mandatory rather than provisional.
2. Student name/public identity, major, previous school, subjects, activities, real projects/skills evidence, plans and permitted contact link will be supplied/verified in T2. Do not derive them from a folder name or invent them.
3. Confirm default language and translation reviewer for each locale. Proposed language switching preserves section and uses no persistence; requirements for deep-linked language URLs, if any, need review.
4. Confirm teacher expectations for absent achievements/projects and for form/authentication test applicability under the no-form/no-auth scope.
5. Confirm how to truthfully populate Codex `vibe_project_url` and platform-link evidence if no shareable project URL exists.
6. Confirm repository publicity, remote URL, approved student/group details, MS Teams form access, hosting account readiness, HTTPS availability, checkpoint dates and student time budget. None is independently verified here.
7. Existing untracked `.gitignore`, `01_Report.docx` and `03_AI_Evidence.docx` predate this task. Preserve them. The Word files are not substitutes for the required final PDFs in `submission/` and have not been reviewed for content.
8. Local workspace configuration names a missing template folder; the actual repository is `tsis01-24B031822`. Use the actual repository path without renaming or changing unrelated setup.

## Teacher supervision checkpoints

`docs/08_checkpoints.md` was inspected: its five checkpoint headings are blank. It remains unchanged. No checkpoint, meeting, feedback, date or approval is claimed.

| Checkpoint | Future review materials | Status |
| --- | --- | --- |
| 01 Requirements approval | Scope/exclusions, proposed public/private/omitted boundary, CSV requirements/stories/criteria, prioritized iterations, risks and open decisions | Pending; documentation draft prepared |
| 02 Design approval | Sitemap, desktop/mobile wireframes, UML sources, architecture and multilingual plan | Pending; no design artifacts created |
| 03 Prototype review | First local/deployed version, repository structure, initial prompt/output and identified risks | Pending; no prototype created |
| 04 Quality review | Traceability, actual executed tests, defects, agentic review and verified corrections | Pending; no website tests/review executed |
| 05 Launch review | Public HTTPS URL, final evidence, reflection and short demonstration | Pending; no deployment performed |

Checkpoint #01 preparation is limited to a proposed privacy boundary: approved public educational/professional facts may be considered; secrets, phone/address/grades/private photos/documents and university materials are private or omitted. An actual item-by-item inventory belongs to T2 and has not been created. The student should bring the intended disclosure choices for discussion and ask whether T2 inventory must precede final approval. After a real review, record actual feedback and resulting changes in `docs/08_checkpoints.md` and affected sources under a later authorization.

## Source references

Sources were read locally in `course-materials/`, including extracted text from all 54 lecture pages and all four guide pages and rendered visual review including screenshot/example slides. These university materials are references only and must not be copied or committed. Page numbers below are one-based PDF pages.

- **L:** `Lesson 14 - Software Engineering - TSIS 01.pdf`: pp. 6-13 project boundaries/languages/originality/privacy/hosting; pp. 14-16 InfinityFree screenshot workflow (Manage, File Manager, `htdocs`); p. 17 task list; pp. 18-33 tasks/minimums; pp. 34-35 content/accessibility; pp. 36-41 design examples for study, not copying; pp. 43-45 package; pp. 47-48 free AI use and evidence; p. 49 checkpoints; pp. 50-51 definition of done; pp. 52-53 deadline/format risks.
- **G:** `TSIS #01 Submission Guide.pdf`: p. 1 deadline, repository, v1.0 SHA/form and exact paths; p. 2 UTF-8, unchanged schemas, requirement/test/exchange minimums and working-source/PDF consistency; p. 3 review table, demo structure, required browser selectors, final checklist and public-data restrictions; p. 4 originality, real evidence and prohibition of instructions to graders.
- **User request:** Task #01 only; at least 10 FR/seven NFR/six US; exact allowed files; actual CSV/Git validation; stop for human review. This stricter scope overrides any implication that later assignment deliverables should be generated now.

## Task #08 executed traceability update — 7 December 2026

The requirements CSV and original acceptance wording remain unchanged. NFR-05 → US-15 → AC-18 is now PASS for scoped hosted engineering acceptance: T-94 verifies all six current text responses and module imports; T-95 validates activated KK/RU/EN privacy and affected navigation/layout at three widths; T-96 validates clean HTTPS asset loading and authored budgets. T-97 separately records seven supplied manual checks; T-98 combines these with earlier HTTPS, navigation/accessibility, storage, approved-profile and security/safe-rendering evidence. See docs/evidence/t8/accepted/acceptance-decision.json and docs/04_testing.md for condition-by-condition references and retained limitations. Earlier failures remain in docs/tests.csv. No requirement was weakened to permit image inequality: no original criterion mandates cryptographic image identity, and delivered-image suitability/privacy was already verified. Final artifacts, reflection, submission commit/tag and genuine teacher checkpoints remain separate, unfinished work; this engineering acceptance does not assert whole-assignment completion.

## Final documentation reconciliation — 7 December 2026

Final artifact preparation preserves all requirements and acceptance wording. AC-18 remains PASS with accepted hosted evidence; the official submission package is not yet complete because PDFs, presentation and final release/form actions are separately pending. The full reflection is556words. The working source and evidence support the report; future final commit/tag must be genuine. No teacher checkpoint completion or on-time submission is inferred.
