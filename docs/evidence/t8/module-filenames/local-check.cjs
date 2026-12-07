/* Only D-01 affected copy/localization/layout/fallback/performance checks; existing tools, no screenshots. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const source=path.resolve('src'),output=path.join(__dirname,process.env.T8_RESULT_FILE||'local-privacy-results.json');
assert.ok(!fs.existsSync(output),'Preserve previous evidence');
const translations=JSON.parse(fs.readFileSync(path.join(source,'content/translations-t8.js'),'utf8').split('export const translations = ')[1].trim().replace(/;$/,''));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost'),f=path.resolve(source,u.pathname==='/'?'index.html':u.pathname.slice(1));if(!f.startsWith(source+path.sep)||!fs.existsSync(f)){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':mime[path.extname(f)],'Cache-Control':'no-store'});res.end(fs.readFileSync(f));});
const results=[];async function check(id,title,fn){if(process.env.T8_ONLY_IDS&&!process.env.T8_ONLY_IDS.split(',').includes(id))return;try{results.push({id,title,result:'PASS',actual:await fn()});}catch(e){results.push({id,title,result:'FAIL',actual:e.message});}}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
 const b=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
 try{
  await check('T-91','Corrected privacy copy/metadata and wrapping at nine width/locale cases',async()=>{
   const cases=[];
   for(const width of [375,768,1440]){
    const c=await b.newContext({viewport:{width,height:1000},reducedMotion:'reduce'}),p=await c.newPage();
    try{await p.goto(base,{waitUntil:'networkidle'});await p.locator('[data-locale=en]:enabled').waitFor();
     for(const locale of ['en','ru','kk']){
      await p.locator('[data-locale='+locale+']').click();await p.locator('#privacy').scrollIntoViewIfNeeded();
      const record=await p.locator('#privacy').evaluate(e=>{const t=e.querySelector('[data-i18n="sections.privacy.copy"]'),r=t.getBoundingClientRect();return {locale:document.documentElement.lang,copy:t.textContent,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,textWidth:r.width,textHeight:r.height,clipped:t.scrollHeight>t.clientHeight+1,focus:document.activeElement.dataset.locale};});
      assert.equal(record.copy,translations[locale].sections.privacy.copy);assert.equal(record.locale,locale);
      assert.ok(record.copy.includes('InfinityFree'));assert.equal(record.focus,locale);assert.ok(!record.clipped&&record.textHeight>0&&record.scrollWidth<=record.clientWidth);
      assert.equal(await p.title(),translations[locale].meta['page-title']);
      cases.push(record);
     }
    }finally{await c.close();}
   }
   return cases;
  });
  await check('T-92','Corrected English fallback without JS and with locale module unavailable',async()=>{
   const cases=[];
   for(const mode of ['no-JS','locale-module-abort']){
    const c=await b.newContext({viewport:{width:375,height:900},javaScriptEnabled:mode!=='no-JS',reducedMotion:'reduce'}),p=await c.newPage();
    try{if(mode==='locale-module-abort')await p.route('**/assets/localization-t8.js*',r=>r.abort());
     await p.goto(base,{waitUntil:'networkidle'});const copy=await p.locator('[data-i18n="sections.privacy.copy"]').textContent();
     assert.equal(copy,translations.en.sections.privacy.copy);assert.equal(await p.locator('html').getAttribute('lang'),'en');assert.equal(await p.locator('section[data-section]').count(),8);
     if(mode==='locale-module-abort')assert.match(await p.locator('#language-status').textContent(),/unavailable/);
     cases.push({mode,correctedEnglishCopy:true,sections:8,hostScope:'Local fallback only; provider may gate a fresh hosted no-JS visit.'});
    }finally{await c.close();}
   }
   return cases;
  });
  await check('T-93','Updated-copy local authored budgets and resource versions',async()=>{
   const cases=[];
   for(const width of [375,768,1440]){
    const c=await b.newContext({viewport:{width,height:1000},reducedMotion:'reduce',deviceScaleFactor:1}),p=await c.newPage();
    const errors=[],failed=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('requestfailed',r=>failed.push(r.url()));
    try{await p.goto(base,{waitUntil:'networkidle'});await p.locator('[data-locale=en]:enabled').waitFor();
     for(const im of await p.locator('img').all()){await im.scrollIntoViewIfNeeded();await im.evaluate(e=>e.decode());}
     const m=await p.evaluate(()=>{const es=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];return {width:innerWidth,dpr:devicePixelRatio,requests:es.length,decodedBytes:es.reduce((n,e)=>n+e.decodedBodySize,0),resources:es.map(e=>new URL(e.name).pathname+new URL(e.name).search)};});
     assert.ok(m.requests<=10&&m.decodedBytes>0&&m.decodedBytes<=1048576);
     assert.deepEqual(m.resources.filter(u=>/\.(js|css)(\?|$)/.test(u)).sort(), ['/assets/styles.css?v=t8-20261207','/assets/main-t8.js','/assets/navigation.js?v=t8-20261207','/assets/localization-t8.js','/content/translations-t8.js'].sort());
     assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);cases.push({...m,errors,failed});
    }finally{await c.close();}
   }
   return cases;
  });
 }finally{
  const report={date:new Date().toISOString(),timezone:'Asia/Qyzylorda',browser:await b.version(),node:process.version,playwright:require('playwright/package.json').version,scope:'Unuploaded versioned-filename working revision; focused local checks only',results,passed:results.filter(r=>r.result==='PASS').length,failed:results.filter(r=>r.result==='FAIL').length};
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n',{flag:'wx'});await b.close();await new Promise(r=>server.close(r));
  console.log(JSON.stringify({passed:report.passed,failed:report.failed,results:results.map(({id,result,actual})=>({id,result,...(result==='FAIL'?{actual}:{})}))}));if(report.failed)process.exitCode=1;
 }
})().catch(e=>{console.error(e.message);process.exitCode=2;server.close();});
