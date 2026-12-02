# Agent instructions

## Scope

This is an original, individually owned KBTU TSIS #01 personal portfolio. Proposed product: a single-page static site in semantic HTML5, CSS3 and vanilla JavaScript for kk/ru/en, with a public HTTPS InfinityFree free subdomain. Proposed exclusions: backend, database, authentication, collection forms, analytics, cookies, browser persistence and runtime dependencies. Personal claims must come from verified student input, never inference or generated biography.

Current authorization is **Task #01 only**. Modify only `docs/01_requirements.md`, `docs/requirements.csv`, `README.md` and `AGENTS.md`. Do not start T2 or later, edit `src/` or other files, install dependencies, create UML, generate reports/presentations, fabricate exchange records, change `submission.json`, commit, push or deploy. Stop after validation for human review. Describing future obligations does not authorize executing them.

Before future work, read the user's active scope, these instructions, relevant working sources and the two official PDFs in local `course-materials/`. The Submission Guide controls exact paths, keys, CSV schemas, markers and submission procedure. Keep PDFs local and untracked; do not reproduce university materials in the public repository. Distinguish university mandates from proposed engineering choices and the user's stricter task scope.

Human approval is required before starting a later task, making major scope/architecture/dependency changes, committing, tagging, pushing or deployment. Present concrete changes and validation for review first. Routine reversible edits and read-only validation within an already authorized task do not need repeat approval. Never alter unrelated files or discard pre-existing work; request expanded scope if a necessary fix falls outside the approved files.

### Repository map

- `README.md`: public overview, status and reproducible verified/planned commands.
- `AGENTS.md`: agent scope, conventions and acceptance/evidence rules.
- `LICENSES.md`: source, owner and license of every reused asset/component (later work).
- `submission.json`: preserve original keys; complete only when authorized and values are verified.
- `src/`: future website files corresponding to hosted `htdocs`; untouched in T1.
- `docs/01_requirements.md`, `docs/requirements.csv`: proposed baseline, backlog and traceability.
- `docs/02_content_privacy.md`, `docs/03_design.md`: later content/privacy inventory, architecture and trade-offs.
- `docs/04_testing.md`, `docs/tests.csv`: later actual tests, failures, fixes and security evidence.
- `docs/05_ai_review.md`: later verified agent review with decision/evidence table.
- `docs/06_deployment.md`, `docs/07_reflection.md`: later launch evidence and 400-600 word reflection.
- `docs/08_checkpoints.md`: genuine teacher checkpoint records only; currently blank headings.
- `docs/diagrams/`: later editable `.mmd`/`.puml` sources, sitemap and desktop/mobile wireframes.
- `docs/evidence/`: later actual screenshots, exact initial implementation prompt and first usable output.
- `ai/exchange-NN.md`: at least six real exchanges spanning the required stages, when authorized.
- `submission/`: exact final `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`.
- `course-materials/`: private local references; must not be committed/published.

The verified repository directory is `tsis01-24B031822`; the configured `tsis01-StudentID` path was absent when T1 began. Do not rename directories or treat a folder name as verified personal content. Pre-existing untracked `.gitignore` and two root Word documents are outside the T1 edit scope; preserve them.

## Commands

Run commands from the actual repository root. Read-only `git status --short`, `git diff --stat`, `git diff --check` and targeted `git diff -- README.md AGENTS.md docs/01_requirements.md docs/requirements.csv` are appropriate for review. Never claim a check passed without running it and inspecting the result.

No runnable page, package manifest or test suite currently exists. The following are **planned, unverified commands**, for later authorized work only:

```sh
# After approved src/index.html implementation; requires an available Python runtime.
python -m http.server 8000 --bind 127.0.0.1 --directory src
# After reviewed local Playwright dependency/configuration/browser setup and real tests exist.
npx --no-install playwright test
```

Loopback development may use `http://127.0.0.1:8000/`; all public hosting/URLs/assets must use HTTPS. Do not install packages or let a command fetch them during T1. Document actual prerequisites, tested commands and browser/environment versions when future implementation/testing occurs. Do not add a build system or runtime framework without human approval.

For T1 CSV validation, use a real CSV parser with strict UTF-8 decoding, the exact header and six fields per record. Check unique/pattern-correct IDs, allowed types, empty FR/NFR parents, US-to-FR/NFR and AC-to-US parents, no missing/cyclic references, at least 10 FR/seven NFR/six US, at least one AC per US, two valid iterations and consistent priorities/iteration inheritance. Compare all root IDs against the backlog and all criteria against the planned verification mapping. Also inspect the actual diff and pre-existing status. Do not create permanent validator files outside the user's allowed scope.

## Conventions

### Code and localization (future implementation)

Prefer simple semantic HTML, maintainable mobile-first CSS and small vanilla JS modules/functions. Keep content and locale strings separate from presentation where practical, use descriptive names, relative static asset paths and no unnecessary packages, frameworks or build step. Use UTF-8 and preserve Kazakh/Cyrillic characters. Implement only approved requirements; avoid unrelated refactors and unexplained generated boilerplate.

Use locale keys `kk`, `ru`, `en` with matching content-key sets and the same section structure/terminology. Localize all essential content, navigation, buttons, meaningful titles/description metadata, alternative text and applicable validation messages. Render plain translation text safely rather than evaluating strings or inserting untrusted HTML. A language change must update `document.documentElement.lang` and preserve the current section. The initial locale is a pending human decision; no persistence is proposed. Student review of every translation is required before release.

### Accessibility and browser markers

Preserve these exact mandatory markers on every applicable main page:

- Language controls: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
- If the controls are inside a mobile menu, its button: `data-testid="menu"`.
- Content blocks: `data-section="intro"`, `data-section="education"`, `data-section="subjects"`, `data-section="activities"`, `data-section="projects"`, `data-section="plans"`, `data-section="contact"`, `data-section="privacy"`.

Every language choice sets `<html lang>` to exactly `kk`, `ru` or `en`. Every main page includes `<meta charset="utf-8">`, viewport metadata and a meaningful localized `<title>`. Use semantic landmarks/headings, descriptive links and actual buttons for actions. Every image needs an appropriate alt attribute (empty for decorative images); essential controls must work by keyboard with visible focus and no traps. Verify no horizontal scrolling at 375 px. Proposed additional review targets are 768/1440 px and text contrast 4.5:1 normal/3:1 large; these extra numeric targets are project decisions, not university thresholds. Do not claim full WCAG certification from these checks.

### Privacy and security

Only truthful, student-approved public content may appear. Do not fabricate identity, education, subjects, skills, employment, projects, awards, participation or plans. Obtain permission for others' information/images before publication. Record source, owner and license of reused photos/icons/components under later authorized work. Do not copy sample sites or present generated claims as verified facts.

Never expose passwords, API keys, tokens, test logins, hosting credentials, private photographs/documents, home addresses, phone numbers, grades, university PDFs or material obtained from login-protected areas. The proposed no-authentication site must omit private material entirely. No secrets in source, prompts, screenshots, generated evidence or Git history. Review both changes and history before a later authorized commit. If authentication is ever approved, credentials belong only in the prescribed private submission route, never in this public repository.

Use HTTPS for all public platforms, URLs and external assets. Prevent unsafe rendering of locale/content strings. Verify essential links and assets, missing-resource/error handling and source backup. Do not add form collection, analytics, embeds, tracking, cookies or browser-storage writes without explicit scope review. Any future input or authentication needs a reviewed threat model and actual validation/access control.

### Requirements and evidence

Preserve `docs/requirements.csv` header exactly: `id,type,parent,text,priority,iteration`. Types/IDs are `FR`/`FR-NN`, `NFR`/`NFR-NN`, `US`/`US-NN`, `AC`/`AC-NN`. Roots have empty parents, stories reference one root, criteria reference one story. Keep stable IDs; never renumber for cosmetic reasons. Use properly quoted UTF-8 CSV with six columns, `high`/`medium` priorities and `1`/`2` iterations for this baseline. A changed priority/iteration must update its children and the Markdown backlog consistently. All requirements are planned until implementation and verification evidence exists.

Each story uses `As a [user], I want [goal], so that [benefit].`; each criterion uses Given / When / Then with observable behavior. Preserve `docs/tests.csv` header `test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix`. Later every AC needs at least one executed test entry, with actual `PASS`/`FAIL`, date, evidence and fixes where applicable. Extra tests may have an empty `ac_id` per the guide. Do not fill it with invented outcomes or treat a plan as an executed test.

Save real exact prompts and complete responses with tool/date, visible model, stage, prompt summary, output used, problems found, changes and verification sources in `ai/exchange-NN.md` only when authorized. Do not invent transcripts, model names, screenshots, first outputs, tests, test participants, commits, deployment URLs/results, teacher comments, approval dates or checkpoint attendance. T1 deliberately leaves exchange templates untouched; the human should preserve this actual chat before later evidence work rather than reconstruct it.

## Acceptance criteria

### Current Task #01

- Four authorized documents only; all original template headings and public-repository warnings retained.
- Proposed baseline with overview, audience/goals, scope/constraints/risks/exclusions, full assignment analysis/references, backlog and at least two iterations.
- At least 10 FR, seven NFR and six linked US, each with a valid Given / When / Then AC. Current proposal: 10 FR, seven NFR, 17 US and 20 AC; all root requirements have verification plans.
- CSV schema, syntax, encoding, IDs, relationships, quantities, priorities, iteration assignments and backlog consistency actually validated; results reported accurately.
- All official language/content selectors, accessibility, HTTPS/privacy and future evidence obligations accounted for.
- Human review and all five teacher checkpoints pending; `docs/08_checkpoints.md` inspected but not changed.
- No implementation, dependency installation, later-task artifact generation, AI-record fabrication, commit, push or deployment.

### Future release (requires later authorization)

Meet the reviewed FR/NFR/US/AC baseline, all eight marked content sections, complete kk/ru/en, semantic/accessible responsive UI and the official browser contract. Use only truthful approved content and permitted assets. Deliver sitemap, both wireframes, two editable UML diagrams and at least two design trade-offs. Keep meaningful human-reviewed commits and exact initial prompt/first usable output.

Execute at least 12 genuine tests and cover every AC (currently 20 planned criteria), including suitable automation, one other manual tester, security, compatibility, failure handling and hosted desktop/mobile behavior in all three languages. Confirm with the teacher how form testing applies to the proposed no-form site; record no-authentication applicability truthfully. Verify important agent findings yourself and document at least three accepted, one corrected and one rejected suggestion with reasons/evidence. Preserve at least six meaningful real exchanges across planning, implementation, testing, debugging, refactoring and review.

Record actual teacher feedback at requirements/design/prototype/quality/launch checkpoints and resulting changes. Deploy the reviewed `src/` contents to mandatory free InfinityFree HTTPS hosting only after approval, then capture real URL/commit/date/screenshots/limitations. Prepare the 400-600 word reflection and all five correctly named submission files, consistent with working sources. Preserve submission JSON keys, final `v1.0` and full 40-character SHA, public repository status and Forms attachment requirements. Guide deadline: 6 December 2026, 23:59 UTC+5; incorrect format or incomplete evidence risks rejection. Never write hidden or visible instructions to influence a grader or assessment tool.

Original mandatory rules retained:

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
