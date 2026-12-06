/* Task #04 implementation smoke checks. Uses an existing Playwright install/browser only. */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:8000/';
const out = process.env.T4_OUTPUT_DIR || path.join(__dirname, 't4-smoke-output');
const sections = ['intro','education','subjects','activities','projects','plans','contact','privacy'];
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const browser = await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE || 'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const report={date:new Date().toISOString(),node:process.version,playwright:require('playwright/package.json').version,browser:await browser.version(),base,scope:'Task #04 implementation smoke only; no formal Task #05/#06 acceptance or deployment',views:[],failures:[]};
 try {
  for(const [name,width,height] of [['desktop',1440,1000],['tablet',768,1000],['mobile',375,900]]){
   const context=await browser.newContext({viewport:{width,height}});const page=await context.newPage();const errors=[],failed=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('requestfailed',r=>failed.push(r.url()));page.on('request',r=>requests.push(r.url()));
   assert.equal((await page.goto(base,{waitUntil:'networkidle'})).status(),200);
   await page.locator('[data-testid="lang-en"]:enabled').waitFor();
   const cases=[];
   for(const locale of ['en','ru','kk']){
    await page.locator(`[data-testid="lang-${locale}"]`).click();
    await page.waitForFunction(l=>document.documentElement.lang===l,locale);
    await page.waitForFunction(l=>getComputedStyle(document.querySelector(`[data-locale="${l}"]`)).backgroundColor==='rgb(192, 132, 252)',locale);
    const state=await page.evaluate(async l=>{
     const {translations}=await import('./content/translations.js');
     const get=k=>k.split('.').reduce((v,k)=>v[k],translations[l]);
     return {lang:document.documentElement.lang,title:document.title,expectedTitle:translations[l].meta['page-title'],description:document.querySelector('meta[name="description"]').content,expectedDescription:translations[l].meta['page-description'],mismatches:[...document.querySelectorAll('[data-i18n]')].filter(el=>el.textContent!==get(el.dataset.i18n)).map(el=>el.dataset.i18n),labels:[...document.querySelectorAll('[data-i18n-aria]')].every(el=>el.getAttribute('aria-label')===get(el.dataset.i18nAria)),sections:[...document.querySelectorAll('[data-section]')].map(s=>s.dataset.section),courses:document.querySelectorAll('[data-course-id]').length,skills:document.querySelectorAll('[data-skill-id^="SK-"]').length,foundations:document.querySelectorAll('[data-skill-id^="AK-"]').length,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,selected:[...document.querySelectorAll('[data-locale][aria-pressed="true"]')].map(b=>b.dataset.locale),buttonColor:getComputedStyle(document.querySelector(`[data-locale="${l}"]`)).backgroundColor};
    },locale);
    assert.equal(state.title,state.expectedTitle);assert.equal(state.description,state.expectedDescription);assert.deepEqual(state.sections,sections);assert.equal(state.courses,20);assert.equal(state.skills,10);assert.equal(state.foundations,10);assert.deepEqual(state.mismatches,[]);assert.ok(state.labels);assert.equal(state.scrollWidth,width);assert.deepEqual(state.selected,[locale]);assert.equal(state.buttonColor,'rgb(192, 132, 252)');
    const destinations=[];
    for(const id of sections){
     const menu=page.locator('[data-testid="menu"]');if(await menu.isVisible())await menu.click();
     await page.locator(`#primary-navigation a[href="#${id}"]`).click();
     await page.waitForFunction(target=>location.hash==='#'+target,id);
     await page.waitForTimeout(40);
     const navState=await page.evaluate(id=>({hash:location.hash,focus:document.activeElement.id,top:document.getElementById(id).getBoundingClientRect().top,header:document.querySelector('.site-header').getBoundingClientRect().bottom}),id);
     assert.equal(navState.focus,id+'-heading');assert.ok(navState.top>=navState.header-2,JSON.stringify({name,locale,id,...navState}));destinations.push(id);
    }
    if(name!=='desktop'){
     const menu=page.locator('[data-testid="menu"]');await menu.click();await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.ok(await menu.evaluate(el=>el===document.activeElement));
    }
    // Anchor via the actual UI, then switch via sticky, always-visible locale controls.
    const menu=page.locator('[data-testid="menu"]');if(await menu.isVisible())await menu.click();await page.locator('#primary-navigation a[href="#subjects"]').click();await page.waitForTimeout(40);
    const next=locale==='en'?'ru':'en';await page.locator(`[data-testid="lang-${next}"]`).click();
    const preserved=await page.evaluate(()=>({hash:location.hash,top:document.getElementById('subjects').getBoundingClientRect().top,header:document.querySelector('.site-header').getBoundingClientRect().bottom,focus:document.activeElement.dataset.locale}));
    assert.equal(preserved.hash,'#subjects');assert.ok(preserved.top>=preserved.header-2 && preserved.top<=preserved.header+28);assert.equal(preserved.focus,next);
    await page.locator(`[data-testid="lang-${locale}"]`).click();
    await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(out,`t4-final-${name}-${locale}.png`)});
    cases.push({locale,...state,destinations,sectionPreserved:true});
   }
   await page.locator('[data-testid="lang-en"]').click();await page.evaluate(()=>scrollTo(0,0));
   if(name!=='tablet')await page.screenshot({path:path.join(out,`t4-final-${name}-full.png`),fullPage:true});
   const performance=await page.evaluate(()=>{const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith(location.origin));return {firstPartyRequests:entries.length,decodedBytes:entries.reduce((sum,e)=>sum+e.decodedBodySize,0),resources:entries.map(e=>new URL(e.name).pathname),cookies:document.cookie,localStorageKeys:Object.keys(localStorage),sessionStorageKeys:Object.keys(sessionStorage)};});
   assert.ok(performance.firstPartyRequests<=10);assert.ok(performance.decodedBytes<=1048576);assert.equal(performance.cookies,'');assert.deepEqual(performance.localStorageKeys,[]);assert.deepEqual(performance.sessionStorageKeys,[]);assert.ok(requests.every(url=>url.startsWith(base)));assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
   await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.button-link').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
   report.views.push({name,width,height,cases,errors,failed,performance,reducedMotion:true});await context.close();
  }
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:900}});const plain=await nojs.newPage();await plain.goto(base);assert.equal(await plain.locator('html').getAttribute('lang'),'en');assert.equal(await plain.locator('[data-course-id]').count(),20);assert.equal(await plain.locator('#primary-navigation a:visible').count(),8);assert.equal(await plain.locator('.site-header').evaluate(el=>getComputedStyle(el).position),'static');await plain.locator('#primary-navigation a[href="#projects"]').click();assert.equal(new URL(plain.url()).hash,'#projects');assert.equal(await plain.evaluate(()=>document.documentElement.scrollWidth),375);report.noJavaScriptFallback=true;await nojs.close();
  const failure=await browser.newPage({viewport:{width:375,height:900}});await failure.goto(base,{waitUntil:'networkidle'});await failure.locator('[data-testid="lang-en"]:enabled').waitFor();
  await failure.evaluate(async()=>{const {translations}=await import('./content/translations.js');delete translations.ru.meta['page-title'];});await failure.locator('[data-testid="lang-ru"]').click();assert.equal(await failure.locator('html').getAttribute('lang'),'en');assert.match(await failure.locator('#language-status').textContent(),/unavailable/);assert.equal(await failure.locator('[data-locale="en"]').getAttribute('aria-pressed'),'true');report.invalidLocaleRetainsEnglish=true;await failure.close();
  const missing=await browser.newPage();await missing.route('**/content/translations.js',r=>r.abort());await missing.goto(base,{waitUntil:'networkidle'});assert.equal(await missing.locator('html').getAttribute('lang'),'en');assert.equal(await missing.locator('[data-course-id]').count(),20);assert.ok(await missing.locator('[data-testid="lang-en"]').isDisabled());await missing.locator('#primary-navigation a[href="#contact"]').click();assert.equal(new URL(missing.url()).hash,'#contact');report.missingModuleKeepsReadableEnglishAndNavigation=true;await missing.close();
  const corrupt=await browser.newPage();await corrupt.route('**/content/translations.js',async route=>{const response=await route.fetch();const source=await response.text();const start=source.indexOf('export const translations = ');const data=JSON.parse(source.slice(start+'export const translations = '.length).trim().replace(/;$/,''));delete data.en.meta['page-title'];await route.fulfill({response,body:'export const translations = '+JSON.stringify(data)+';'});});await corrupt.goto(base,{waitUntil:'networkidle'});assert.equal(await corrupt.locator('html').getAttribute('lang'),'en');assert.ok(await corrupt.locator('[data-testid="lang-en"]').isDisabled());assert.match(await corrupt.locator('#language-status').textContent(),/unavailable/);assert.equal(await corrupt.locator('[data-course-id]').count(),20);report.invalidInitialMetadataKeepsStaticFallback=true;await corrupt.close();
  report.result='PASS';
 } catch(e){report.result='FAIL';report.failures.push(e.stack);process.exitCode=1;}
 finally{fs.writeFileSync(path.join(out,'t4-smoke-results.json'),JSON.stringify(report,null,2));await browser.close();process.stdout.write(JSON.stringify({result:report.result,views:report.views.map(v=>({name:v.name,locales:v.cases.length,...v.performance})),failures:report.failures}));}
})().catch(e=>{process.stderr.write(e.stack);process.exitCode=2;});
