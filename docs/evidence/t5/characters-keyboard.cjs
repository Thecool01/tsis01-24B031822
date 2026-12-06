const {chromium}=require('playwright');const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');const out=process.env.T5_OUTPUT_DIR||__dirname;fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true}),results=[];
try{for(const width of [375,768,1440]){const ctx=await b.newContext({viewport:{width,height:1000}}),p=await ctx.newPage();await p.goto('http://127.0.0.1:8000/',{waitUntil:'networkidle'});const cdp=await ctx.newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
for(const locale of ['kk','ru','en']){await p.locator(`[data-locale="${locale}"]:enabled`).click();await p.waitForFunction(l=>document.documentElement.lang===l,locale);
const text=await p.locator('body').innerText();assert.ok(!text.includes(String.fromCharCode(0xfffd)));if(locale==='kk')assert.match(text,/[ӘәҒғҚқҢңӨөҰұҮүҺһІі]/);if(locale==='ru')assert.match(text,/[А-Яа-я]/);
const {root}=await cdp.send('DOM.getDocument');const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'.hero-copy'});const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});assert.ok(fonts.some(f=>f.glyphCount>0));
// Keyboard activation of navigation; locale switch preserves an explicitly anchored section.
const menu=p.locator('[data-testid="menu"]');if(await menu.isVisible()){await menu.focus();await p.keyboard.press('Enter');}
await p.locator('#primary-navigation a[href="#education"]').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>document.activeElement.id==='education-heading');
const next=locale==='kk'?'ru':'kk';await p.locator(`[data-locale="${next}"]`).click();const visible=await p.locator('#education').evaluate(e=>{const r=e.getBoundingClientRect();return r.bottom>document.querySelector('.site-header').getBoundingClientRect().bottom&&r.top<innerHeight});assert.ok(visible);
await p.locator(`[data-locale="${locale}"]`).click();await p.locator('.skip-link').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>document.activeElement.id==='intro-heading');
if(width===375&&locale!=='en'){await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(200);await p.screenshot({path:path.join(out,`mobile-${locale}-characters.png`)});}
results.push({width,locale,noReplacementCharacters:true,expectedScriptPresent:true,platformFonts:fonts,keyboardAnchorAndSkip:true,educationSectionPreserved:true});}
await ctx.close();}
fs.writeFileSync(path.join(out,'characters-keyboard-results.json'),JSON.stringify({result:'PASS',results,limits:'Browser glyph usage plus two genuine screenshots; no fluent-human linguistic approval.'},null,2));console.log('PASS: nine character/font and keyboard-anchor cases; KK/RU mobile screenshots saved.');}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
