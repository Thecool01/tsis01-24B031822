/* Focused hosted follow-up. Existing Chrome/Playwright; normal provider verification only.
   No source edits, cookie injection, TLS bypass, screenshots, canvas/image export or uploads. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const base='https://nikolay-ishutin.infy.click/';
const baseline='127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06';
const out=__dirname, reportPath=path.join(out,'hosted-focused-results.json');
if(fs.existsSync(reportPath))throw Error('Refusing to overwrite hosted evidence');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const blob=rel=>execFileSync('git',['show',baseline+':src/'+rel]);
const results=[];
function requireThat(ok,message,details){if(!ok){const e=Error(message);e.details=details;throw e;}}
async function check(id,title,fn){try{results.push({id,title,result:'PASS',actual:await fn()});}catch(e){results.push({id,title,result:'FAIL',actual:{message:e.message,details:e.details||null}});}}
async function storage(p,c){return {stores:await p.evaluate(async()=>({localStorage:{count:localStorage.length,keys:Object.keys(localStorage)},sessionStorage:{count:sessionStorage.length,keys:Object.keys(sessionStorage)},indexedDB:typeof indexedDB.databases==='function'?await indexedDB.databases():null,cacheStorage:await caches.keys()})),cookies:(await c.cookies(base)).map(({name,domain,path,secure,httpOnly,sameSite,expires})=>({name,domain,path,secure,httpOnly,sameSite,expires}))};}
async function settle(p){await p.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'),{},{timeout:6000});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 const p=await context.newPage();const requests=[],responses=[],failures=[],errors=[];
 p.on('request',r=>requests.push({url:r.url(),type:r.resourceType()}));
 p.on('response',r=>responses.push({url:r.url(),status:r.status(),contentType:r.headers()['content-type']||null}));
 p.on('requestfailed',r=>failures.push({url:r.url(),reason:r.failure()?.errorText}));
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const report={date:new Date().toISOString(),timezone:'Asia/Qyzylorda',baseline,browser:await browser.version(),node:process.version,playwright:require('playwright/package.json').version,
  method:'Normal existing headless Chrome outside restricted execution sandbox; TLS defaults, ordinary provider JavaScript/cookie verification, no manual cookie injection or challenge intervention.',results};
 try{
  const response=await p.goto(base,{waitUntil:'networkidle',timeout:30000});
  await p.locator('[data-locale=en]:enabled').waitFor();
  report.connection={status:response.status(),finalURL:p.url(),certificate:await response.securityDetails()};
  report.initialNetwork={requests:requests.slice(),responses:responses.slice(),failures:failures.slice(),errors:errors.slice(),performance:await p.evaluate(()=>({viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,entries:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].map(e=>({url:e.name,decodedBytes:e.decodedBodySize,transferBytes:e.transferSize}))}))};
  await check('T-68','Same-origin original WebP HTTP bodies versus committed files',async()=>{
   const files=[];const dir=path.join(out,'origin-bodies');fs.mkdirSync(dir,{recursive:true});
   for(const name of ['portrait-480.webp','graduation-480.webp','guitar-480.webp','medals-480.webp']){
    // Fetch runs in the already verified normal browser session, with its ordinary same-origin cookies.
    // Response.arrayBuffer yields original HTTP entity bytes, with no canvas/bitmap codec/export path.
    const r=await p.evaluate(async name=>{const r=await fetch('./assets/images/'+name,{credentials:'same-origin',cache:'no-store'});return {status:r.status,url:r.url,type:r.headers.get('content-type'),bytes:Array.from(new Uint8Array(await r.arrayBuffer()))};},name);
    const body=Buffer.from(r.bytes),expected=blob('assets/images/'+name);
    const item={name,status:r.status,url:r.url,contentType:r.type,bytes:body.length,responseSHA256:sha(body),committedSHA256:sha(expected),exactEqual:body.equals(expected),magic:body.subarray(0,4).toString()};
    files.push(item);requireThat(r.status===200&&r.type?.includes('image/webp')&&item.magic==='RIFF','Expected original WebP response, not a provider challenge body',item);
    fs.writeFileSync(path.join(dir,name),body,{flag:'wx'});
   }
   requireThat(files.every(x=>x.exactEqual),'Origin image bytes differ from committed release',files);
   return {files,conclusion:'All original HTTP bodies match; earlier pageAssets export mismatches are export-processing differences, not origin-file mismatches.'};
  });
  await check('T-69','Hosted storage inventory before/after interaction',async()=>{
   const before=await storage(p,context);
   for(const lang of ['kk','ru','en'])await p.locator('[data-locale='+lang+']').click();
   await p.locator('[data-subject-action=expand]').click();await p.locator('[data-subject-action=collapse]').click();
   const after=await storage(p,context);
   requireThat([before,after].every(s=>s.stores.localStorage.count===0&&s.stores.sessionStorage.count===0&&Array.isArray(s.stores.indexedDB)&&s.stores.indexedDB.length===0&&s.stores.cacheStorage.length===0),'Unexpected browser storage observed',{before,after});
   return {before,after,limitation:'Counts/names only; no cookie/storage values logged. Normal hosted contexts only, not all clients.'};
  });
  await check('T-70','Hosted reduced-motion load and live preference change',async()=>{
   const reduced=await browser.newContext({viewport:{width:375,height:900},reducedMotion:'reduce'});
   let atLoad;
   try{const q=await reduced.newPage();await q.goto(base,{waitUntil:'networkidle',timeout:30000});await q.locator('[data-locale=en]:enabled').waitFor();
    await q.locator('[data-testid=menu]').click();await q.locator('#primary-navigation a[href="#education"]').click();await q.waitForFunction(()=>document.activeElement.id==='education-heading');
    atLoad=await q.evaluate(()=>({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,running:document.getAnimations().filter(a=>a.playState==='running').length,opacity:getComputedStyle(document.querySelector('.hero')).opacity,transition:getComputedStyle(document.querySelector('.hero')).transitionDuration,focus:document.activeElement.id}));
    requireThat(atLoad.reduced&&atLoad.running===0&&atLoad.opacity==='1'&&atLoad.transition==='0s'&&atLoad.focus==='education-heading','Reduced-motion load/focus mismatch',atLoad);
   }finally{await reduced.close();}
   const live=await context.newPage();let liveResult;
   try{await live.goto(base,{waitUntil:'networkidle',timeout:30000});await live.locator('[data-locale=en]:enabled').waitFor();await settle(live);
    await live.locator('#privacy').evaluate(e=>e.scrollIntoView({behavior:'instant'}));
    await live.waitForFunction(()=>document.getAnimations().some(a=>a.playState==='running'),{},{timeout:4000});
    const normalRunning=await live.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length);
    await live.emulateMedia({reducedMotion:'reduce'});
    await live.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'));
    liveResult=await live.evaluate(()=>({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,running:document.getAnimations().filter(a=>a.playState==='running').length,opacity:getComputedStyle(document.querySelector('.privacy-card')).opacity,transition:getComputedStyle(document.querySelector('.hero')).transitionDuration}));
    requireThat(normalRunning>0&&liveResult.reduced&&liveResult.running===0&&liveResult.opacity==='1'&&liveResult.transition==='0s','Live reduced-motion cancellation mismatch',{normalRunning,liveResult});
    return {atLoad,normalRunning,liveResult};
   }finally{await live.close();}
  });
  await check('T-71','Hosted locale-offset reproduction with settled navigation',async()=>{
   const cases=[];
   for(const width of [375,768,1440])for(const motion of ['reduce','no-preference']){
    const c=await browser.newContext({viewport:{width,height:width===375?900:1000},reducedMotion:motion});
    try{const q=await c.newPage();await q.goto(base,{waitUntil:'networkidle',timeout:30000});await q.locator('[data-locale=en]:enabled').waitFor();await settle(q);
     const menu=q.locator('[data-testid=menu]');if(await menu.isVisible())await menu.click();
     await q.locator('#primary-navigation a[href="#education"]').click();await q.waitForFunction(()=>document.activeElement.id==='education-heading');await settle(q);
     for(const locale of ['kk','ru','en']){
      const before=await q.locator('#education').evaluate(e=>e.getBoundingClientRect().top);
      await q.locator('[data-locale='+locale+']').click();await settle(q);
      const after=await q.locator('#education').evaluate(e=>e.getBoundingClientRect().top);
      const focus=await q.evaluate(()=>document.activeElement.dataset.locale),lang=await q.locator('html').getAttribute('lang');
      cases.push({width,motion,locale,before,after,delta:after-before,focus,lang});
     }
    }finally{await c.close();}
   }
   requireThat(cases.every(c=>Math.abs(c.delta)<2&&c.lang===c.locale&&c.focus===c.locale),'Meaningful locale offset/focus discrepancy reproduced',cases);
   return {cases,conclusion:'No meaningful defect reproduced in this settled normal Chrome procedure; preserve earlier in-app tool offset and student normal observation. No source fix justified.'};
  });
  await check('T-72','Approved profile destination availability',async()=>{
   const links=[];
   for(const url of ['https://github.com/Thecool01','https://www.linkedin.com/in/nikolay-ishutin-0b9185296/']){
    const q=await context.newPage();
    try{let response=null,error=null;try{response=await q.goto(url,{waitUntil:'domcontentloaded',timeout:25000});}catch(e){error=e.message;}
     // Only endpoint status/URL/title are collected; no profile/body information is extracted.
     links.push({requested:url,status:response?.status()||null,finalURL:q.url(),title:await q.title(),error});
    }finally{await q.close();}
   }
   requireThat(links.every(l=>l.status===200&&!l.error&&!/authwall|login|checkpoint|challenge/.test(l.finalURL)),'Not every public profile could be verified without access restrictions',links);
   return {links,limitation:'Availability only; account ownership/message capability not independently verified. No contact sent or extra profile information collected.'};
  });
  await check('T-73','Authored text HTTP bodies versus deployed commit',async()=>{
   const files=[];
   for(const rel of ['index.html','assets/styles.css','assets/main.js','assets/navigation.js','assets/localization.js','content/translations.js']){
    const url=rel==='index.html'?base:'./'+rel+'?v=t7-20261207';
    const r=await p.evaluate(async url=>{const r=await fetch(url,{credentials:'same-origin',cache:'no-store'});return {status:r.status,url:r.url,type:r.headers.get('content-type'),text:await r.text()};},url);
    const expected=blob(rel).toString('utf8'),equal=r.text.replace(/\r\n/g,'\n')===expected.replace(/\r\n/g,'\n');
    files.push({path:rel,status:r.status,url:r.url,contentType:r.type,LFNormalizedEqual:equal,responseUTF8SHA256:sha(Buffer.from(r.text)),commitSHA256:sha(Buffer.from(expected))});
   }
   requireThat(files.every(f=>f.status===200&&f.LFNormalizedEqual),'Hosted authored text does not match deployed commit',files);
   return {files,limitation:'Text comparison permits CRLF/LF; current deployed commit, not the new unuploaded privacy revision.'};
  });
 }finally{
  report.passed=results.filter(r=>r.result==='PASS').length;report.failed=results.filter(r=>r.result==='FAIL').length;
  fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n',{flag:'wx'});await context.close();await browser.close();
  console.log(JSON.stringify({passed:report.passed,failed:report.failed,results:results.map(({id,result,actual})=>({id,result,...(result==='FAIL'?{actual}:{})}))}));
  if(report.failed)process.exitCode=1;
 }
})().catch(e=>{console.error(e.message);process.exitCode=2;});
