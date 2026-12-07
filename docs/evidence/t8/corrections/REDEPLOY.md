# D-01 correction and image restoration — student upload required

The agent has not uploaded anything. The public site still serves deployed commit127ec10/t7;the working privacy correction is uncommitted. AC-18 stays pending.

Upload these exact local files with InfinityFree File Manager,overwriting the corresponding files while keeping their folders:

| Local file | Destination | Reason |
| --- | --- | --- |
|src/index.html|htdocs/index.html|Corrected English fallback and stylesheet/bootstrap version references|
|src/assets/main.js|htdocs/assets/main.js|Coherent navigation/localization import versions|
|src/assets/localization.js|htdocs/assets/localization.js|Coherent translations import version|
|src/content/translations.js|htdocs/content/translations.js|Corrected KK/RU/EN privacy statements|
|src/assets/images/portrait-480.webp|htdocs/assets/images/portrait-480.webp|Restore confirmed served-byte mismatch|
|src/assets/images/graduation-480.webp|htdocs/assets/images/graduation-480.webp|Restore confirmed served-byte mismatch|
|src/assets/images/guitar-480.webp|htdocs/assets/images/guitar-480.webp|Restore confirmed served-byte mismatch|
|src/assets/images/medals-480.webp|htdocs/assets/images/medals-480.webp|Restore confirmed served-byte mismatch|

The four image sources are unchanged committed originals;do not regenerate,re-encode,resize or save through an image editor. CSS and navigation.js content are unchanged,so those files do not require another upload;new query versions resolve to their existing filenames. Do not upload reports,docs/evidence,course materials,.git or private originals. No automatic deploy or deletion of extra host files is included. The four960pxvariants were not part of this mismatch investigation;their raw-host equality remains outside this four-image result.

`redeploy-manifest.json` records exact local byte lengths and SHA-256 for all eight files. Source text was saved withLF;an unintended text-line-ending conversion is distinguishable from a content change,but WebP bytes must match exactly.

## Post-upload checks

1. In a normal browser with JavaScript/cookies enabled,refresh the HTTPS site. Do not disable provider security or manually insert its cookie. Confirm CSS/JS graph URLs use t8-20261207. At Privacy,switchEN/RU/KK and confirm the author/provider distinction;English fallback must carry the same correction.
2. Fetch each image through that already verified same-origin browser session and compare response-body SHA-256 to the manifest. ActualHTTP bodies—not screenshots,canvas exports,pageAssets bundles or decoded-pixel comparisons—are required for binary equality. This agent already captured those bodies before upload in origin-bodies/;all four currently differ and equal earlier export hashes.
3. If browser automation is unavailable,use Firefox Network:with caching disabled,load the public site,visit the images as needed,select each exact assets/images/*-480.webp request and use **Save Response As** where available. Save the response body without opening/re-saving it in an editor. Confirm200,image/webp,RIFF/WebP bytes and compare the downloaded file with localsrc usingSHA-256. AnHTMLpreflight response is not image evidence;return to normal browsing and do not bypass it.
4. Alternatively,download each file directly from htdocs/assets/images using InfinityFree File Manager's Download action,keeping original bytes. This verifies the physical uploaded file. If FileManager bytes match but normalHTTP bodies do not,record server/response processing as the remaining issue;do not silently accept a different hash.

PowerShell examples (run from repository root;substitute the folder containing your untouched downloaded response bodies):

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'src/assets/images/portrait-480.webp'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\path\to\downloaded\portrait-480.webp'
```

Repeat for graduation-480.webp,guitar-480.webp and medals-480.webp. Return filenames,HTTP status/MIME,byte lengths and hashes only—no cookie values,credentials or account screenshots are needed.

5. Open the exact approved LinkedIn URL in your normal browser and report whether the intended profile opens,redirects to sign-in or is unavailable. The automated attempt returned999;do not defeat an access challenge. GitHub200 was verified independently.
6. After upload,repeat a small privacy/locale/focus/resource check and retain any failed history. Existing hosted storage-empty,reduced-motion and settled-position results apply to the old deployed source;they support unchanged runtime behavior but do not prove the corrected copy was uploaded.

## Saved procedures and actual outcomes

- supported-browser-probe.json:normal Chrome outside restricted execution sandbox works with defaultTLS;this is not a protection workaround.
- hosted-focused.cjs / hosted-focused-results.json:actual same-origin fetch/arrayBuffer bodies and SHA256;storage counts/names;reduced motion;18settled locale switches;profile status/title only;six text bodies versus committed127ec10. FourPASS/twoFAIL;the failures are genuine image mismatch and LinkedIn999. The script refuses to overwrite its saved report;its text reference remains the old deployed commit,so it must not be mislabeled a post-upload working-copy verification.
- source-check.py / source-results.json:only three privacy values changed;English fallback/inventory parity,five coherent version references,six JS syntax checks and unchanged previous T8 evidence.
- local-privacy-results.json:first local run preserves a T-75wrong-selector failure;T-76fallback andT-77budgets passed. local-privacy-run-02.json reruns onlyT-75 and passes allninewidth/locale cases. No full local suite or screenshots.

Local working-copy budget:10requests/219610decoded bytes atDPR1/375,768,1440 after all images. Old deployed hosted1440×1000/DPR1:10authored entries/238047decoded bytes;2additional provider requests recorded separately. Do not mix these measurements. The public old privacy text remains inaccurate until the student uploads the correction.
