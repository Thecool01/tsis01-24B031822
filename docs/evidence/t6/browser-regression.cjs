/* Task #05 multilingual/accessibility browser verification. Existing Playwright/Chrome only; no package installation. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8000/';
const out=process.env.T6_OUTPUT_DIR||__dirname;
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const report={date:new Date().toISOString(),node:process.version,playwright:require('playwright/package.json').version,browser:await browser.version(),scope:'Task #06 adapted T5 regression; local automated coverage, not human or hosted acceptance',views:[],noScript:[],failures:[]};
 if(process.env.T6_REGRESSION_RESUME){const prior=JSON.parse(fs.readFileSync(process.env.T6_REGRESSION_RESUME,'utf8'));assert.equal(prior.views.length,3);report.views=prior.views;report.resumedMatrixFrom=path.basename(process.env.T6_REGRESSION_RESUME);report.originalMatrixDate=prior.date;}
 async function locale(page,lang){await page.locator(`[data-locale="${lang}"]`).click();await page.waitForFunction(l=>document.documentElement.lang===l&&getComputedStyle(document.querySelector(`[data-locale="${l}"]`)).backgroundColor==='rgb(192, 132, 252)',lang);await page.mouse.move(2,2);}
 async function shot(){} // This regression run captures no images; four refinement views are captured separately.
 async function settled(page){await page.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running')&&[...document.querySelectorAll('details:not([open])')].every(e=>getComputedStyle(e,'::details-content').contentVisibility==='hidden'));}
 async function visibleCourses(page,expected,noScript=false){if(!noScript)await settled(page);
  const items=page.locator('[data-course-id]:visible');assert.equal(await items.count(),expected);
  for(const li of await items.all()){
   assert.ok(await li.locator('h4').isVisible());assert.ok(await li.locator('p').isVisible());
   const text=await li.evaluate(el=>({id:el.dataset.courseId,title:el.querySelector('h4').textContent,description:el.querySelector('p').textContent,overflow:el.querySelector('p').scrollHeight>el.querySelector('p').clientHeight+1}));
   assert.ok(text.id&&text.title&&text.description&&!text.overflow);
  }
 }
 try{
  for(const [name,width,height] of (process.env.T6_REGRESSION_RESUME?[]:[['desktop',1440,1000],['tablet',768,1000],['mobile',375,900]])){
   const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});const page=await ctx.newPage();const errors=[],failed=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('requestfailed',r=>failed.push(r.url()));page.on('request',r=>requests.push(r.url()));
   assert.equal((await page.goto(base,{waitUntil:'networkidle'})).status(),200);await page.locator('[data-locale="en"]:enabled').waitFor();
   const initialPerformance=await page.evaluate(()=>{const es=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith(location.origin));return {requests:es.length,decodedBytes:es.reduce((s,e)=>s+e.decodedBodySize,0),resources:es.map(e=>new URL(e.name).pathname)};});
   assert.ok(initialPerformance.requests<=10&&initialPerformance.decodedBytes<=1048576);
   const ax=await ctx.newCDPSession(page);const documentNode=(await ax.send('DOM.getDocument')).root.nodeId;
   async function nativeExpanded(selector,expected){const {nodeId}=await ax.send('DOM.querySelector',{nodeId:documentNode,selector});const {nodes}=await ax.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false});assert.equal(nodes[0].role.value,'DisclosureTriangle');assert.equal(nodes[0].properties.find(p=>p.name==='expanded').value.value,expected);}
   const cases=[];
   for(const lang of ['en','ru','kk']){
    await locale(page,lang);
    const translations=await page.evaluate(async()=>{const {translations}=await import('./content/translations.js?v=t6-20261207');const d=translations[document.documentElement.lang],get=k=>k.split('.').reduce((v,k)=>v[k],d);return {texts:[...document.querySelectorAll('[data-i18n]')].every(e=>e.textContent===get(e.dataset.i18n)),labels:[...document.querySelectorAll('[data-i18n-aria]')].every(e=>e.getAttribute('aria-label')===get(e.dataset.i18nAria)),alts:[...document.images].every(e=>e.alt===get(e.dataset.i18nAlt)),title:document.title===d.meta['page-title'],metadata:document.querySelector('meta[name=description]').content===d.meta['page-description'],skills:document.querySelectorAll('[data-skill-id^="SK-"]').length,foundations:document.querySelectorAll('[data-skill-id^="AK-"]').length,invalidCharacters:document.body.textContent.includes('\uFFFD')};});
    assert.ok(translations.texts&&translations.labels&&translations.alts&&translations.title&&translations.metadata&&!translations.invalidCharacters);assert.equal(translations.skills,10);assert.equal(translations.foundations,10);
    const destinations=[];
    for(const id of ['intro','education','subjects','activities','projects','plans','contact','privacy']){
      const menu=page.locator('[data-testid="menu"]');if(await menu.isVisible())await menu.click();await page.locator(`#primary-navigation a[href="#${id}"]`).click();
      await page.waitForFunction(id=>document.activeElement.id===id+'-heading',id);assert.equal(await page.evaluate(()=>document.activeElement.id),id+'-heading');assert.equal(new URL(page.url()).hash,'#'+id);await page.waitForTimeout(800);assert.ok(await page.locator('#'+id).evaluate(e=>{const r=e.getBoundingClientRect();return r.bottom>document.querySelector('.site-header').getBoundingClientRect().bottom&&r.top<innerHeight;}));destinations.push(id);
    }
    const images=[];
    for(const im of await page.locator('img').all()){
      await im.scrollIntoViewIfNeeded();await im.evaluate(async e=>{if(!e.complete)await e.decode();});
      const info=await im.evaluate(e=>{const b=e.getBoundingClientRect();return {alt:e.alt,width:b.width,height:b.height,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight,objectFit:getComputedStyle(e).objectFit,currentSrc:new URL(e.currentSrc).pathname};});
      assert.ok(info.alt&&info.naturalWidth&&info.width<=width&&info.height>0);assert.ok(Math.abs(info.width/info.height-info.naturalWidth/info.naturalHeight)<.02||['contain','cover'].includes(info.objectFit));images.push(info);
    }
    const headings=await page.locator('main h1,main h2,main h3,main h4').evaluateAll(es=>es.map(e=>+e.tagName[1]));assert.equal(headings.filter(h=>h===1).length,1);for(let i=1;i<headings.length;i++)assert.ok(headings[i]<=headings[i-1]+1);
    const menuEscape=page.locator('[data-testid="menu"]');if(await menuEscape.isVisible()){await menuEscape.focus();await page.keyboard.press('Enter');assert.equal(await menuEscape.getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await menuEscape.getAttribute('aria-expanded'),'false');assert.ok(await menuEscape.evaluate(e=>e===document.activeElement));}
    await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.button-link').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');await page.emulateMedia({reducedMotion:'no-preference'});
    const details=page.locator('details[data-category]');assert.equal(await details.count(),6);assert.equal(await page.locator('details[open]').count(),0);
    await page.locator('[data-subject-action="expand"]').focus();await page.keyboard.press('Tab');assert.ok(await details.first().locator('summary').evaluate(e=>e===document.activeElement));
    const focus=await page.evaluate(()=>({style:getComputedStyle(document.activeElement).outlineStyle,width:getComputedStyle(document.activeElement).outlineWidth}));assert.equal(focus.style,'solid');assert.equal(focus.width,'3px');
    const counts=[6,1,4,4,3,2],ids=[];
    for(let i=0;i<6;i++){
     const summary=details.nth(i).locator('summary');await summary.focus();await page.keyboard.press('Enter');assert.ok(await details.nth(i).evaluate(e=>e.open));
     await nativeExpanded(`#category-g${i+1} summary`,true);await visibleCourses(page,counts[i]);
     ids.push(...await details.nth(i).locator('[data-course-id]').evaluateAll(items=>items.map(e=>e.dataset.courseId)));
     const labels=await details.nth(i).locator('[data-i18n]').evaluateAll(async items=>{const {translations}=await import('./content/translations.js?v=t6-20261207');const locale=document.documentElement.lang;const get=k=>k.split('.').reduce((v,p)=>v[p],translations[locale]);return items.every(e=>e.textContent===get(e.dataset.i18n));});assert.ok(labels);
     await page.keyboard.press('Space');assert.ok(!await details.nth(i).evaluate(e=>e.open));await nativeExpanded(`#category-g${i+1} summary`,false);await settled(page);assert.equal(await page.locator('[data-course-id]:visible').count(),0);
    }
    assert.equal(new Set(ids).size,20);
    const expand=page.locator('[data-subject-action="expand"]'),collapse=page.locator('[data-subject-action="collapse"]');await expand.click();assert.equal(await page.locator('details[open]').count(),6);await visibleCourses(page,20);assert.ok(await expand.isDisabled());assert.ok(await collapse.isEnabled());
    const flow=await details.evaluateAll(items=>items.every(e=>['visible','clip'].includes(getComputedStyle(e).overflowY)&&getComputedStyle(e.querySelector('.course-list')).overflowY==='visible'));assert.ok(flow);
    await collapse.click();await settled(page);assert.equal(await page.locator('details[open]').count(),0);assert.ok(await collapse.isDisabled());assert.ok(await expand.isEnabled());
    const first=details.first();await first.locator('summary').focus();await page.keyboard.press('Enter');
    const next=lang==='en'?'ru':'en';await locale(page,next);assert.deepEqual(await page.locator('details[open]').evaluateAll(es=>es.map(e=>e.dataset.category)),['g1']);await visibleCourses(page,6);
    assert.equal(await page.locator('[data-course-id="CSCI1102"] h4').textContent(),await page.evaluate(async()=>{const {translations}=await import('./content/translations.js?v=t6-20261207');return translations[document.documentElement.lang].sections.subjects.groups.g1.courses.c1.title;}));
    const section=await page.evaluate(()=>{const r=document.getElementById('subjects').getBoundingClientRect();return {top:r.top,bottom:r.bottom,header:document.querySelector('.site-header').getBoundingClientRect().bottom,focus:document.activeElement.dataset.locale};});assert.ok(section.bottom>section.header&&section.top<height);assert.equal(section.focus,next);
    await locale(page,lang);await collapse.click();await settled(page);
    const geometry=await page.evaluate(()=>{const header=document.querySelector('.site-header'),h=header.getBoundingClientRect();const controls=[...header.querySelectorAll('.languages button,.menu-toggle')].filter(e=>!e.hidden);return {radius:getComputedStyle(header).borderTopRightRadius,headerWidth:h.width,headerHeight:h.height,controlsContained:controls.every(e=>{const b=e.getBoundingClientRect();return b.left>=h.left&&b.right<=h.right&&b.top>=h.top&&b.bottom<=h.bottom;}),viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,rootOverflow:getComputedStyle(document.documentElement).overflowX,bodyOverflow:getComputedStyle(document.body).overflowX};});
    assert.ok(parseFloat(geometry.radius)>0&&geometry.controlsContained);assert.equal(geometry.scrollWidth,width);assert.equal(geometry.rootOverflow,'visible');assert.equal(geometry.bodyOverflow,'visible');
    const menu=page.locator('[data-testid="menu"]');if(await menu.isVisible()){await menu.click();assert.ok(await page.locator('#primary-navigation').isVisible());assert.equal(await page.locator('#primary-navigation a:visible').count(),8);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);await page.keyboard.press('Escape');}
    const type=await page.evaluate(()=>{const f=s=>parseFloat(getComputedStyle(document.querySelector(s)).fontSize);return {hero:f('.hero h1'),section:f('h2'),card:f('.skill-card h3'),body:f('.hero-copy'),course:f('.course-list p'),support:f('.eyebrow'),navigation:f('nav a'),stat:f('.stat strong'),devicePixelRatio,visualScale:visualViewport.scale};});
    assert.ok(type.hero>=(name==='mobile'?40:48)&&type.hero<=64);assert.ok(type.section>=24&&type.section<=32&&type.card>=18&&type.card<=22);assert.equal(type.body,16);assert.equal(type.course,16);assert.ok(type.support>=13&&type.support<=14);assert.equal(type.visualScale,1);assert.equal(type.devicePixelRatio,1);
    await page.evaluate(()=>scrollTo(0,0));await shot(page,`${name}-${lang}-top.png`);
    if(lang==='en'){if(name==='desktop'){await page.locator('.medals-card').scrollIntoViewIfNeeded();await shot(page,'desktop-achievements.png');}
     if(name==='desktop')await shot(page,'desktop-collapsed-full.png',{fullPage:true});
     await first.locator('summary').click();const menuButton=page.locator('[data-testid="menu"]');if(await menuButton.isVisible())await menuButton.click();await page.locator('#primary-navigation a[href="#subjects"]').click();
     await shot(page,`${name}-subjects-expanded.png`);
     if(name==='mobile'){await first.locator('summary').evaluate(e=>e.focus({preventScroll:true}));await shot(page,'mobile-subject-interaction.png');}
     await collapse.click();await settled(page);
    }
    cases.push({locale:lang,translations,images,destinations,semanticHeadings:true,reducedMotion:true,categories:6,accessibleCourseIDs:ids,keyboardEnterSpace:true,nativeExpandedState:true,allExpandCollapse:true,openCategorySurvivesLanguageSwitch:true,visibleFocus:focus,geometry,typography:type});
   }
   const perf=await page.evaluate(()=>{const all=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith(location.origin));return {requests:all.length,decodedBytes:all.reduce((s,e)=>s+e.decodedBodySize,0),cookies:document.cookie,localStorageKeys:Object.keys(localStorage),sessionStorageKeys:Object.keys(sessionStorage),collapsedPageHeight:document.documentElement.scrollHeight};});
   assert.ok(perf.requests<=10&&perf.decodedBytes<=1048576);assert.equal(perf.cookies,'');assert.deepEqual(perf.localStorageKeys,[]);assert.deepEqual(perf.sessionStorageKeys,[]);assert.ok(requests.every(url=>url.startsWith(base)));assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
   report.views.push({name,width,height,cases,initialPerformance,performanceAfterAllSections:perf,errors,failed});await ctx.close();
  }
  for(const width of [375,768,1440]){
   const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width,height:1000}}),page=await ctx.newPage();await page.goto(base);assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.ok(!await page.locator('.subject-actions').isVisible());
   const groups=page.locator('details[data-category]');for(const group of await groups.all()){await group.locator('summary').focus();await page.keyboard.press('Enter');assert.ok(await group.evaluate(e=>e.open));}await page.waitForTimeout(260);await visibleCourses(page,20,true);assert.equal(await page.locator('#primary-navigation a:visible').count(),8);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);report.noScript.push({width,nativeKeyboardExpansion:true,all20CompleteDescriptionsAccessible:true});await ctx.close();
  }
  const failure=await browser.newPage({viewport:{width:375,height:900}});await failure.goto(base,{waitUntil:'networkidle'});await failure.locator('[data-testid="lang-en"]:enabled').waitFor();
  await failure.evaluate(async()=>{const {translations}=await import('./content/translations.js?v=t6-20261207');delete translations.ru.media.portraitAlt;});await failure.locator('[data-testid="lang-ru"]').click();assert.equal(await failure.locator('html').getAttribute('lang'),'en');assert.match(await failure.locator('#language-status').textContent(),/unavailable/);assert.equal(await failure.locator('[data-locale="en"]').getAttribute('aria-pressed'),'true');report.invalidLocaleRetainsEnglish=true;await failure.close();
  const missing=await browser.newPage();await missing.route('**/content/translations.js*',r=>r.abort());await missing.goto(base,{waitUntil:'networkidle'});assert.equal(await missing.locator('html').getAttribute('lang'),'en');assert.equal(await missing.locator('[data-course-id]').count(),20);assert.ok(await missing.locator('[data-testid="lang-en"]').isDisabled());await missing.locator('#primary-navigation a[href="#contact"]').click();assert.equal(new URL(missing.url()).hash,'#contact');report.missingModuleKeepsReadableEnglishAndNavigation=true;await missing.close();
  const corrupt=await browser.newPage();await corrupt.route('**/content/translations.js*',async route=>{const response=await route.fetch();const source=await response.text();const start=source.indexOf('export const translations = ');const data=JSON.parse(source.slice(start+'export const translations = '.length).trim().replace(/;$/,''));delete data.en.meta['page-title'];await route.fulfill({response,body:'export const translations = '+JSON.stringify(data)+';'});});await corrupt.goto(base,{waitUntil:'networkidle'});assert.equal(await corrupt.locator('html').getAttribute('lang'),'en');assert.ok(await corrupt.locator('[data-testid="lang-en"]').isDisabled());assert.match(await corrupt.locator('#language-status').textContent(),/unavailable/);assert.equal(await corrupt.locator('[data-course-id]').count(),20);report.invalidInitialMetadataKeepsStaticFallback=true;await corrupt.close();

  report.result='PASS';
 }catch(e){report.result='FAIL';report.failures.push(e.stack.replaceAll(process.cwd(),'[PRIVACY REDACTION: local repository root]').replaceAll(os.homedir(),'[PRIVACY REDACTION: local user directory]'));process.exitCode=1;}
 finally{fs.writeFileSync(path.join(out,'browser-results.json'),JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify({result:report.result,views:report.views.map(v=>({name:v.name,locales:v.cases.length,initialPerformance:v.initialPerformance,performanceAfterAllSections:v.performanceAfterAllSections})),noScript:report.noScript,failures:report.failures}));}
})().catch(e=>{console.error(e);process.exitCode=2});
