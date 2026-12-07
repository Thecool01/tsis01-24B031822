# TSIS #01 — Task #06: Testing, Security and Quality

Proceed with Task #06 Phase 1 according to AGENTS.md.

Tasks #01–05 have been completed and committed. The student accepts the current layout and content, except for minor remaining improvements.

Reuse existing verified context, requirements, implementation and validation scripts. Inspect only relevant files.

## 1. Final minor improvements

Before formal regression testing:

- Make scroll-reveal animations more noticeable: approximately 700–800 ms, 24–30 px vertical movement and a short stagger where appropriate.
- Add subtle card elevation and glow on hover.
- Use smooth scrolling for user-initiated navigation without breaking focus, section retention or browser history.
- Preserve prefers-reduced-motion, native fallback and immediately accessible content. Avoid permanent hidden states, excessive motion and unnecessary libraries.
- Correct localized personal information: the student was born in Kaskelen, Kazakhstan, and still lives there.
- Include Twenty One Pilots, Linkin Park, Kendrick Lamar, Jay-Z and Travis Scott in the concise music preferences.
- Synchronize docs/02_content_privacy.md with the current approved public content.

The previous animation implementation passed automated motion checks, but the student reported that the effect was barely noticeable. Treat this as genuine usability feedback, not a confirmed total animation failure.

Do not redesign the website.

## 2. Requirements traceability and formal testing

Inspect docs/requirements.csv and the official Task #06 instructions.

Execute at least 20 applicable tests covering all 20 acceptance criteria, with additional tests where needed.

Reuse and adapt existing Task #04 and #05 validation scripts rather than recreating the entire testing infrastructure.

Cover:

- All eight website sections and navigation destinations.
- Kazakh, Russian and English localization.
- Metadata, accessible labels and image alternatives.
- Responsive layouts at 375, 768 and 1440 px.
- Professional links.
- Keyboard navigation, focus, contrast and accessibility.
- Subject accordions.
- Animations and reduced-motion behavior.
- Browser compatibility using available browsers.
- JavaScript-disabled fallback.
- Missing or invalid translation data.
- Performance budgets.
- Privacy and security.
- Maintainability.

Record actual browser versions, environments, commands and results.

Do not claim cross-browser compatibility for browsers that were not tested.

Forms and authentication are not implemented. Document their non-applicability without counting them as executed passing tests.

## 3. Security and dependability

Review:

- HTTPS requirements and insecure resource references.
- Safe DOM updates and locale/input validation.
- Credentials and secret handling in authored files and Git history.
- Private-photo handling and metadata removal.
- Approved external links.
- Cookies, tracking and browser storage.
- Graceful failure and readable English fallback.
- Source backup and Git repository recovery.
- Missing assets and runtime errors.

Do not expose actual sensitive values in evidence.

Record confirmed findings, corrections and residual risks. Fix genuine defects and rerun affected tests.

## 4. Test records and documentation

Update:

- docs/04_testing.md
- docs/tests.csv
- AGENTS.md
- README.md where necessary.

Preserve the exact CSV header:

test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix

Use stable test IDs and valid acceptance criterion references.

Record actual outcomes as PASS or FAIL according to the official format.

Preserve evidence of genuine failures and subsequent corrections.

Provide a requirements traceability table mapping every acceptance criterion to its executed test result or clearly identified pending verification.

Do not fabricate passing results for unexecuted tests.

## 5. Manual user testing

Prepare a short manual test procedure for another person covering:

- Finding education, projects and contact without coaching.
- Reaching each destination within two navigation activations.
- Switching languages.
- Expanding academic subject categories.
- Reviewing readability, photographs and navigation.
- Reporting any difficulties or defects.

Leave actual participant feedback and manual results pending until the student supplies them.

Do not impersonate a human tester.

## 6. Deployed-site verification

The planned public website is:

https://nikolay-ishutin.infy.click/

Prepare the deployed-site verification procedure.

If the website has not yet been deployed, explicitly mark hosted HTTPS checks and the corresponding acceptance criteria as pending in docs/04_testing.md.

Do not fabricate hosted results or insert unexecuted tests as PASS/FAIL records.

Do not deploy during this interaction.

## 7. Evidence and execution efficiency

Save genuine results, reusable test scripts and a concise validation record under docs/evidence/t6/.

Use existing validation evidence where relevant.

Capture only essential new screenshots, preferably 2–4 representative images. Avoid redundant screenshots and repeated visual inspection.

Preserve all earlier evidence, original prompts and the first usable output snapshot.

## 8. Allowed changes

Modify only relevant files in:

- src/
- docs/04_testing.md
- docs/tests.csv
- docs/02_content_privacy.md
- docs/03_design.md if required for consistency
- docs/evidence/t6/
- README.md
- AGENTS.md
- LICENSES.md if required

Do not weaken requirements or performance budgets.

Do not add unnecessary dependencies, update Word reports, create AI exchange records, commit, push, tag, deploy or start Task #07.

## Expected response

Provide a concise report containing:

1. Implemented improvements.
2. Executed test count and PASS/FAIL statistics.
3. Acceptance criterion coverage.
4. Confirmed defects and corrections.
5. Security and dependability findings.
6. Actual performance results.
7. Modified files and evidence locations.
8. Pending manual and deployed-site checks.

Stop for student review.