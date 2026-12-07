# Resolve the served-copy discrepancy before release

Final browser checks still see old127ec10/t7privacy text and four unchanged imagehashmismatches. A fresh session,no-store/no-cache directives and unique query did not change the results. This rules out treating a simple local-browser refresh as sufficient;it does not prove whether upload location,selected source copy or upstreamcache is responsible.

First compare two representative files without uploading or editing anything:

1. From the File Manager for this exact domain,download the **actual** `htdocs/index.html` and `htdocs/assets/images/guitar-480.webp` as binary files. Do not open/re-save the image in an editor;do not use a screenshot or browserexport.
2. In the current local repository,index.html must contain `t8-20261207` and `InfinityFree may use technical cookies`. The servedHTML saved in served-index-fresh.html instead equals old127ec10.
3. Run PowerShell comparisons from the current repository root:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'src/index.html'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\path\to\FileManager-download\index.html'
Get-FileHash -Algorithm SHA256 -LiteralPath 'src/assets/images/guitar-480.webp'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\path\to\FileManager-download\guitar-480.webp'
```

Expected current indexSHA256: `c07c4befbf5f88e8965326979e12e161f517158baefa890c60f8443e00df5ea6`.

Expected original guitarSHA256: `4383eeaef58b55524df57e42fdded8601492792ad65488c29a6e35a92f627c38`.

Currently served guitarSHA256: `dad4e493fc3612aa940955add8d11ecb899cd6a36d82c9a98b71675162e2521c`.

If FileManager downloads differ from local,the selected uploaded files or active document root need correction. Use the exact current local working files,not the old committed/GitHub127ec10snapshot. The full eight-file upload list and expected hashes remain in ../corrections/REDEPLOY.md and redeploy-manifest.json. If physical FileManager files match but publicHTTP does not,retain that evidence and investigate domain mapping or provider/servercache rather than editing original assets. No server setting change,cache-disabling configuration or protection bypass is authorized/performed here.

Return file names,byte lengths and hashes only;no credentials,cookie values or private account screenshots. No further LinkedIn request is needed:correct destination/authenticatedFirefox access is manually verified,while unauthenticated visibility and historical999are documented external limitations.

AC-18 remains pending until actual publicprivacy/version/imagechecks match. No finalsubmissioncommit orv1.0tag exists for this uncommittedworkingrevision.
