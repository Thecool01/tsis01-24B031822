/* Final affected hosted checks. Normal existing Chrome, no protection bypass or external profile requests. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const out=__dirname,output=path.join(out,'hosted-results.json'),base='https://nikolay-ishutin.infy.click/';
assert.ok(!fs.existsSync(output),'Refusing to overwrite final evidence');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const data=JSON.parse(fs.readFileSync('src/content/translations-t8.js','utf8').split('export const translations = ')[1].trim().replace(/;$/,''));
const baseline='127ec10b72a738aa5b80f8e3c7647ffbe2ad9f06';
const results=[];async function check(id,title,fn){try{results.push({id,title,result:'PASS',actual:await fn()});}catch(e){results.push({id,title,result:'FAIL',actual:{message:e.message,details:e.details||null}});}}
function verify(ok,message,details){if(!ok){const e=Error(message);e.details=details;throw e;}}
const settle=p=>p.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'),{},{timeout:6000});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 const c=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});const p=await c.newPage();
 const requests=[],responses=[],errors=[],failed=[];
 p.on('request',r=>requests.push({url:r.url(),type:r.resourceType()}));p.on('response',r=>responses.push({url:r.url(),status:r.status(),contentType:r.headers()['content-type']||null}));
 p.on('requestfailed',r=>failed.push({url:r.url(),reason:r.failure()?.errorText}));p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const report={date:new Date().toISOString(),timezone:'Asia/Qyzylorda',browser:await browser.version(),node:process.version,playwright:require('playwright/package.json').version,
  deployedRevision:'Student-deployed versioned-filename t8 working candidate; original base127ec10, no new commit/tag created',method:'Normal Chrome outside restricted execution sandbox; defaultTLS and ordinary provider JS/cookies. No spoofing, manual cookie injection, challenge manipulation, canvas exports, source edits, uploads or external LinkedIn requests.',results};
 try{
  const r=await p.goto(base,{waitUntil:'networkidle',timeout:30000});await p.locator('[data-locale=en]:enabled').waitFor();
  report.connection={url:p.url(),status:r.status(),security:await r.securityDetails()};
  report.initialNetwork={requests:requests.slice(),responses:responses.slice(),failed:failed.slice(),errors:errors.slice(),performance:await p.evaluate(()=>({viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,entries:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].map(e=>({url:e.name,decodedBytes:e.decodedBodySize,transferBytes:e.transferSize}))}))};
  await check('T-94','Hosted text bodies, version graph and static English privacy fallback',async()=>{
   const files=[];
   for(const rel of ['index.html','assets/styles.css','assets/main-t8.js','assets/navigation.js','assets/localization-t8.js','content/translations-t8.js']){
    const url=rel==='index.html'?base:'./'+rel+(['assets/styles.css','assets/navigation.js'].includes(rel)?'?v=t8-20261207':'');
    const body=await p.evaluate(async url=>{const r=await fetch(url,{credentials:'same-origin',cache:'no-store'});return {status:r.status,text:await r.text(),type:r.headers.get('content-type'),url:r.url};},url);
    const expected=fs.readFileSync(path.join('src',rel),'utf8');
    fs.writeFileSync(path.join(out,rel.replaceAll('/','_')+'.txt'),body.text,{flag:'wx'});
    const item={path:rel,status:body.status,contentType:body.type,normalizedEqual:body.text.replace(/\r\n/g,'\n')===expected.replace(/\r\n/g,'\n'),responseUTF8SHA256:sha(Buffer.from(body.text)),workingSHA256:sha(Buffer.from(expected))};files.push(item);
    if(rel==='index.html'){
     verify(body.text.includes(data.en.sections.privacy.copy),'Corrected English fallback absent',item);
     verify(body.text.includes('lang="en"')&&body.text.includes('t8-20261207'),'English lang or new asset version absent',item);
    }
   }
   const urls=await p.evaluate(()=>[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href));
   verify(files.every(x=>x.status===200&&x.normalizedEqual)&&urls.some(u=>u.endsWith('/assets/main-t8.js'))&&urls.some(u=>u.endsWith('/assets/styles.css?v=t8-20261207')),'Hosted authored text differs from current working candidate',{files,urls});
   const main=fs.readFileSync(path.join(out,'assets_main-t8.js.txt'),'utf8'),loc=fs.readFileSync(path.join(out,'assets_localization-t8.js.txt'),'utf8');
   verify(main.includes("'./localization-t8.js'")&&main.includes("'./navigation.js?v=t8-20261207'")&&loc.includes("'../content/translations-t8.js'"),'Internal import graph mismatch');
   return {files,entryURLs:urls,internalImportsVerified:true,comparison:'CRLF/LF normalized;privacy fallback read from original HTML,not inferred from localized DOM. Fresh no-JS provider gating remains a separate limitation.'};
  });
  await check('T-95','Affected hosted privacy/localization/layout and navigation',async()=>{
   const cases=[];
   for(const width of [375,768,1440]){await p.setViewportSize({width,height:1000});
    for(const locale of ['kk','ru','en']){
     await p.locator('[data-locale='+locale+']').click();const menu=p.locator('[data-testid=menu]');if(await menu.isVisible()&&await menu.getAttribute('aria-expanded')!=='true')await menu.click();
     await p.locator('#primary-navigation a[href="#privacy"]').click();await p.waitForFunction(()=>document.activeElement.id==='privacy-heading');await settle(p);
     const actual=await p.evaluate(()=>({lang:document.documentElement.lang,title:document.title,copy:document.querySelector('[data-i18n="sections.privacy.copy"]').textContent,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,clipped:(()=>{const e=document.querySelector('[data-i18n="sections.privacy.copy"]');return e.scrollHeight>e.clientHeight+1;})(),focus:document.activeElement.id,hash:location.hash}));
     verify(actual.copy===data[locale].sections.privacy.copy&&actual.lang===locale&&actual.title===data[locale].meta['page-title']&&actual.scrollWidth<=actual.clientWidth&&!actual.clipped&&actual.focus==='privacy-heading'&&actual.hash==='#privacy','Privacy copy/localization/layout mismatch',{width,locale,...actual});
     cases.push({width,locale,...actual});
    }
   }
   return {cases,note:'Only affected privacy navigation/layout;prior full navigation,storage,motion,settled-offset checks reused.'};
  });
  await check('T-96','Final hosted authored performance/resources/mixed content',async()=>{
   const cases=[];
   // Fresh contexts isolate initial page loads from deliberate verification Fetch requests.
   for(const dpr of [1]){
    const ctx=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:dpr}),q=await ctx.newPage();const network=[],bad=[],err=[];
    q.on('response',r=>network.push({url:r.url(),status:r.status(),type:r.headers()['content-type']||null}));q.on('requestfailed',r=>bad.push({url:r.url(),reason:r.failure()?.errorText}));q.on('pageerror',e=>err.push(e.message));q.on('console',m=>{if(m.type()==='error')err.push(m.text());});
    try{await q.goto(base,{waitUntil:'networkidle',timeout:30000});await q.locator('[data-locale=en]:enabled').waitFor();
     for(const im of await q.locator('img').all()){await im.scrollIntoViewIfNeeded();await im.evaluate(e=>e.decode());}
     const totals=await q.evaluate(()=>{const es=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];return {dpr:devicePixelRatio,viewport:[innerWidth,innerHeight],count:es.length,decodedBytes:es.reduce((n,e)=>n+e.decodedBodySize,0),entries:es.map(e=>({url:e.name,bytes:e.decodedBodySize})),images:[...document.images].map(e=>({url:e.currentSrc,complete:e.complete,naturalWidth:e.naturalWidth}))};});
     const record={...totals,network,failed:bad,errors:err};cases.push(record);
     verify(totals.count<=10&&totals.decodedBytes>0&&totals.decodedBytes<=1048576&&totals.entries.every(e=>e.url.startsWith('https://'))&&network.every(r=>r.status===200)&&!bad.length&&!err.length&&totals.images.every(im=>im.complete&&im.naturalWidth>0),'Hosted resource/budget/error assertion failed',record);
    }finally{await ctx.close();}
   }
   return {cases,providerSeparation:'Performance entries belong to final document;network also records provider challenge document and aes.js separately. Deliberate verification Fetches excluded.'};
  });
 }finally{
  report.passed=results.filter(x=>x.result==='PASS').length;report.failed=results.filter(x=>x.result==='FAIL').length;
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n',{flag:'wx'});await c.close();await browser.close();
  console.log(JSON.stringify({passed:report.passed,failed:report.failed,results:results.map(({id,result,actual})=>({id,result,...(result==='FAIL'?{actual}:{})}))}));if(report.failed)process.exitCode=1;
 }
})().catch(e=>{console.error(e.message);process.exitCode=2;});
