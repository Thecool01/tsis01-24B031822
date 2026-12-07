# Task #08 versioned module upload — student action pending

This uncommitted working correction changes filenames to avoid the observed stale responses at the old paths. It does not establish the hosting/cache cause or guarantee a successful public update. No original image asset changes or repeated uploads are requested.

Upload from the current local src/ tree into the active domain htdocs, preserving these exact paths, in this order:

1. src/content/translations-t8.js → htdocs/content/translations-t8.js
2. src/assets/localization-t8.js → htdocs/assets/localization-t8.js
3. src/assets/main-t8.js → htdocs/assets/main-t8.js
4. Replace src/index.html → htdocs/index.html **last**, after the three modules are present.

Use upload-manifest.json for exact byte counts and SHA-256 values. Do not upload the old committed baseline instead: it lacks the current privacy correction. CSS, navigation.js and photos require no upload for this change. No duplicate old module implementations remain in local src/. Existing remote unversioned files are not referenced by the new page; cleanup is outside this upload step and is not needed to switch the entry point. Keeping them temporarily permits older already-loaded pages to finish.

After upload, use a normal supported browser session (allow the provider's ordinary security verification; do not bypass it). Open the public URL and inspect DevTools Network with cache disabled:

- HTML loads ./assets/main-t8.js. Its dependency graph loads ./navigation.js?v=t8-20261207, ./localization-t8.js and ../content/translations-t8.js. Styles remain ./assets/styles.css?v=t8-20261207. There must be no requests to the three old module paths from a fresh corrected page.
- All required named modules return successful JavaScript responses, without missing assets, mixed content or authored console/runtime errors. Compare actual same-origin HTTP text/body hashes with upload-manifest.json where available; URL labels alone do not prove correct response bodies.
- Activate KK, RU, then EN. Each privacy paragraph must contain InfinityFree and the localized technical-cookie disclosure; verify the static English paragraph with JavaScript disabled after provider access where supported. Preserve any provider limitation honestly.
- For a quick check after each manual language activation, run this read-only expression in DevTools: ({lang:document.documentElement.lang,infinityFreeMentioned:document.querySelector('[data-i18n="sections.privacy.copy"]').textContent.includes('InfinityFree')}). All three expected languages must return true.

Record actual results and any errors; AC-18 remains PENDING until this public verification is complete. Existing image-byte inequality and external LinkedIn restrictions remain separately documented; neither is retested by these instructions. No deployment, commit, report or final-release action was performed by the agent.
