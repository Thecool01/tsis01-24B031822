# Task #04 — first usable output

Captured 04 December 2026, 21:53:02 (UTC+5), before subsequent inspection/cleanup/refactoring or visual improvements. The six authored files are preserved unchanged in `src/`; SHA-256 values are in `manifest.json`. No dependencies, private references or credentials are included.

From the repository root, preview this historical snapshot with an existing Python runtime:

```sh
python -m http.server 8001 --bind 127.0.0.1 --directory docs/evidence/t4-first-output/src
```

The first capture actually used the same files from live `src/` at `http://127.0.0.1:8000/`, via `python -m http.server 8000 --bind 127.0.0.1 --directory src` (bundled Python executable). The 8001 snapshot command is a reproducible instruction, not a claimed execution.

Initial smoke: Chrome 158.0.8127.89, Playwright 1.62.1; HTTP 200 at 1440×1000 and 375×900; all three locale controls exercised; eight sections, 20 subjects, ten reported skills and ten foundations present. Captured console/page/resource error lists were empty, and the 375 px document width was 375 px. See `../t4-initial-smoke.json` and `../t4-first-desktop.png`, `../t4-first-mobile.png` (matching `-full.png` full-page captures also retained).

These limited observations establish a usable first output, not formal multilingual, accessibility, security, browser-compatibility, performance or hosted acceptance. Full code/visual inspection and error-path checks follow this snapshot. Human translation/factual review, external profile availability and InfinityFree behavior remain unverified. Any subsequently discovered first-output defects belong in the later Task #04 implementation review; do not replace these source files or screenshots with corrected versions.
