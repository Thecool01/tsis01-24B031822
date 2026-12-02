# TSIS #01 personal website

## Student

Student identity, full name, group, verified major, previous high school and personal portfolio content await student confirmation. Do not infer biography or qualifications from repository/folder names. Only approved public details will be published; actual content preparation belongs to Task #02.

## Links

- Public website: not deployed; no verified URL available.
- Public GitHub repository URL and visibility: not independently verified in this task; no link invented.
- AI assistant: OpenAI Codex. A shareable vibe-project URL and the appropriate submission value require teacher clarification.
- Deployment target: mandatory free InfinityFree hosting/subdomain over HTTPS; account and HTTPS readiness not verified.

## Scope

An original personal portfolio for recruiters, university teachers, peers and professional visitors. The proposed single-page site uses semantic HTML5, CSS3 and vanilla JavaScript, with Kazakh (kk), Russian (ru) and English (en). Planned sections are introduction, education (KBTU, major, previous school), completed subjects, activities/achievements, projects/skills evidence, future plans, safe contact and privacy. Content must be truthful, student-approved and suitable for public release.

**Current status:** Task #01 documentation draft, awaiting human and Teacher Checkpoint #01 review. The website is not implemented. No tests of website behavior, teacher approvals, completed AI-evidence records or deployment are claimed. Later assignment tasks are planned only. See `docs/01_requirements.md` for complete source-referenced assignment analysis, risks, decisions and the two-iteration backlog; `docs/requirements.csv` contains 10 FR, seven NFR, 17 US and 20 AC, all planned.

The proposed implementation has no backend, database, authentication, form collection, analytics, cookies, browser persistence or runtime packages. Contact will use a student-approved HTTPS professional-profile link. These are scope choices awaiting review; they must not be presented as university prohibitions. Confirm with the teacher how the forms testing category applies to a no-form site.

## How to run

There is no runnable website or automated test suite yet. No dependencies were installed. Do not treat the commands below as successful execution evidence.

**Planned local preview**, after approved implementation creates an entry page in `src/`, from the repository root with Python available:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory src
```

Planned local preview address: `http://127.0.0.1:8000/`. This is a loopback development endpoint; all deployed/public hosting, URLs and assets must use HTTPS. Preview execution has not been verified. A production build step is not proposed.

**Planned browser tests:** Playwright, subject to human approval of development dependencies, configuration and browser setup in a later task. There is no package manifest, config or test suite at present. Once a reviewed local installation and suite exist, a proposed command is:

```sh
npx --no-install playwright test
```

This command is not verified and must not trigger installation during Task #01. Later testing must map every AC into `docs/tests.csv`, execute at least 12 genuine tests, cover all 20 planned AC, and include manual testing with at least one other person. Proposed coverage includes Chromium/Firefox, keyboard/contrast, three locales, 375/768/1440 px layouts, links/assets, failure handling, privacy/security and the actual HTTPS host. No-form/no-auth cases require truthful applicability notes, not fabricated passes.

Read-only review commands used for documentation inspection are `git status --short`, `git diff --stat`, `git diff --check` and `git diff -- README.md AGENTS.md docs/01_requirements.md docs/requirements.csv`. See the task response for actual validation outcomes; this list is not itself evidence of test success. All repository text remains UTF-8. Coding and evidence conventions are in `AGENTS.md`.

## Repository map

Keep exact case-sensitive names defined by the Submission Guide.

```text
README.md                    overview, status and planned workflow
AGENTS.md                    agent scope, conventions and acceptance rules
LICENSES.md                  reused asset/component source, owner and license
submission.json              official submission fields; unchanged in Task #01
src/                         future website files, matching hosted htdocs contents
docs/
  01_requirements.md         proposed baseline and Agile backlog
  02_content_privacy.md      future inventory, classification, permissions and ethics
  03_design.md               future architecture and design decisions
  04_testing.md              future genuine automated/manual/security evidence
  05_ai_review.md            future human-verified agentic review decisions
  06_deployment.md           future launch evidence
  07_reflection.md           future 400-600 word reflection
  08_checkpoints.md          genuine teacher reviews only; currently blank headings
  requirements.csv           exact id,type,parent,text,priority,iteration schema
  tests.csv                  future AC-to-test results; current template unchanged
  diagrams/                  future editable UML, sitemap and both wireframes
  evidence/                  future screenshots, initial prompt and first output
ai/                          exchange-01.md through exchange-06.md or more
submission/
  01_Report.pdf              future report matching working sources
  02_Source.txt              repository and vibe-platform links
  03_AI_Evidence.pdf         future exact prompts/responses and evaluation
  04_Demo.txt                public URL, release commit and limitations
  05_presentation.pptx       future development/features/challenges/report summary
```

`course-materials/` holds local university references and must never be published or committed. The current `.gitignore` is pre-existing and untracked; inspect its protection before a separately approved commit. Existing root Word drafts are outside this task and are not the required final PDFs. None of these existing files was authored or changed by this task.

## Acceptance and development plan

Iteration 1 plans baseline review, approved content/privacy planning, design/UML review and a first usable semantic prototype with eight sections, navigation and maintainable content structure. Iteration 2 plans complete localization, responsive/accessibility quality, real tests, security and agentic review, InfinityFree HTTPS launch and final evidence/submission. All later work awaits human authorization; no unfinished item is marked complete.

Mandatory future browser contract: controls `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` on every main page; `data-testid="menu"` on a containing mobile-menu button; correct `html lang` after switching; `data-section` values `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`; semantic HTML, UTF-8, viewport metadata, meaningful localized titles and an alt attribute on every image. At 375 px there must be no horizontal scrolling. Every essential public link and asset must work over HTTPS.

## Deployment and submission plan

After approvals, upload only the reviewed `src/` release contents to InfinityFree `htdocs` using File Manager/FTP; never upload repository metadata, private documents, course PDFs or hosting credentials. Verify the actual HTTPS subdomain in all languages on desktop/mobile and record URL, screenshots, launch date, final commit and observed hosting limitations. No hosting account or deployment action occurs in Task #01.

The guide requires a public GitHub repository through course end, meaningful incremental commits, final `v1.0` tag, all five files in `submission/`, and one Microsoft Forms response via MS Teams with the full 40-character SHA of `v1.0` and completed `submission.json` attached. Only that SHA is graded. The guide deadline is **6 December 2026, 23:59 (UTC+5)**; submit before that cutoff. No commit, tag, push, form submission or deployment is authorized in this task.

## Privacy and security rules

Publish only verified student-approved facts and permission-cleared assets. Never expose passwords, tokens, API keys, test logins, hosting credentials, private photographs/documents, home addresses, phone numbers, grades or files obtained from login-protected areas. Inspect both staged content and history before a later authorized commit. Do not commit university materials. Record the source, owner and license of every reused photo, icon or component when later work is approved.

Report only actual tests, real AI exchanges, genuine teacher feedback and observed deployment results. Preserve exact prompts and complete responses rather than reconstructing them; record visible tool/model information without guessing. Never include instructions to manipulate a grader or assessment tool. Human review is required before major scope/architecture/dependency changes, commits or deployment. This documentation draft itself is already authorized by the current request.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
