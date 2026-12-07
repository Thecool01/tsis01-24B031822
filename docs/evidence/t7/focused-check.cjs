/* T7 focused regression. Existing Playwright/Chrome only; no screenshots or external requests.
   Usage: node focused-check.cjs before|after <new-results.json>. Refuses to overwrite evidence. */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const [phase, output] = process.argv.slice(2);
assert.ok(['before', 'after'].includes(phase) && output, 'Specify before|after and a NEW result filename');
assert.ok(!fs.existsSync(output), 'Refusing to overwrite existing evidence');
const root = process.cwd(), src = path.join(root, 'src');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp' };
const widths = [375, 768, 1440], locales = ['en', 'ru', 'kk'];
const results = [];
const hash = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
function publicFile(url) {
  const pathname = decodeURIComponent(new URL(url).pathname);
  const f = path.resolve(src, pathname === '/' ? 'index.html' : pathname.slice(1));
  return f.startsWith(src + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}
function verify(ok, message, details) {
  if (!ok) { const e = new Error(message); e.details = details; throw e; }
}
async function check(test_id, ac_id, title, fn) {
  if (process.env.T7_ONLY_IDS && !process.env.T7_ONLY_IDS.split(',').includes(test_id)) return;
  try { results.push({ test_id, ac_id, title, result: 'PASS', actual: await fn() }); }
  catch (e) { results.push({ test_id, ac_id, title, result: 'FAIL', actual: { message: e.message, details: e.details || null } }); }
}
const frames = p => p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
async function visibility(p) {
  return p.evaluate(() => {
    const e = document.activeElement, r = e.getBoundingClientRect();
    const header = document.querySelector('.site-header'), h = header.getBoundingClientRect();
    const rect = a => ({ top: a.top, bottom: a.bottom, left: a.left, right: a.right });
    const points = [[.5,.5],[.2,.25],[.8,.75]].map(([x,y]) => {
      const hit = document.elementFromPoint(r.left + r.width*x, r.top + r.height*y);
      return !!hit && (hit === e || e.contains(hit));
    });
    const headerIntersects = !header.contains(e) && r.top < h.bottom && r.bottom > h.top && r.left < h.right && r.right > h.left;
    // The fixed skip link intentionally paints above the header; hit tests establish occlusion.
    const behindHeader = headerIntersects && !points.every(Boolean);
    const style = getComputedStyle(e);
    return { tag: e.tagName, id: e.id, category: e.closest('details')?.dataset.category || null,
      text: e.textContent.trim().replace(/\s+/g, ' ').slice(0,100), rect: rect(r), header: rect(h),
      inViewport: r.top >= -.5 && r.bottom <= innerHeight+.5 && r.left >= -.5 && r.right <= innerWidth+.5,
      headerIntersects, behindHeader, hitTests: points, outline: style.outlineStyle, outlineWidth: parseFloat(style.outlineWidth),
      key: e.tagName + '|' + e.outerHTML, scrollY };
  });
}
const clear = s => s.inViewport && !s.behindHeader && s.hitTests.every(Boolean);
const height = width => width === 375 ? 900 : 1000;
let browser, base;
async function pageFor(width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: height(width) }, reducedMotion: 'reduce', deviceScaleFactor: 1, ...options });
  const page = await context.newPage();
  await page.route('**/*', r => new URL(r.request().url()).origin === new URL(base).origin ? r.continue() : r.abort());
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.locator('[data-locale=en]:enabled').waitFor();
  return { context, page };
}
async function destination(page, id) {
  const menu = page.locator('[data-testid=menu]');
  if (await menu.isVisible() && await menu.getAttribute('aria-expanded') !== 'true') await menu.click();
  await page.locator(`#primary-navigation a[href="#${id}"]`).click();
  await page.waitForFunction(id => document.activeElement.id === id+'-heading', id);
  await frames(page);
}
const server = http.createServer((req, res) => {
  const f = publicFile('http://127.0.0.1' + req.url);
  if (!f) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(f));
});
(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    await check('T-41', 'AC-16', 'Original F-01 reverse-keyboard reproduction', async () => {
      const context = await browser.newContext({ viewport: { width:375, height:900 }, reducedMotion:'reduce' });
      try {
        const p = await context.newPage();
        // Original review used route-served local files at this synthetic origin.
        await p.route('**/*', r => {
          const f = new URL(r.request().url()).hostname === 'review.local' && publicFile(r.request().url());
          return f ? r.fulfill({ body:fs.readFileSync(f), contentType:mime[path.extname(f)] }) : r.abort();
        });
        await p.goto('http://review.local/', { waitUntil:'networkidle' });
        await p.locator('[data-locale=en]:enabled').waitFor();
        await destination(p, 'contact');
        await p.keyboard.press('Tab'); await p.keyboard.press('Tab');
        assert.match(await p.locator(':focus').getAttribute('href'), /linkedin/);
        for (let i=0;i<7;i++) await p.keyboard.press('Shift+Tab');
        await frames(p);
        const state = await visibility(p);
        const label = await p.locator(':focus .category-title').evaluate(e => {
          const r=e.getBoundingClientRect(), hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
          return { top:r.top, bottom:r.bottom, hitHeader:!!hit?.closest('header') };
        });
        const details = { procedure:'375x900 EN reduced motion; Menu -> Contact; Tab twice to LinkedIn; Shift+Tab seven times', state, label };
        verify(state.category === 'g2' && clear(state) && !label.hitHeader, 'Focused Databases control/label must be visible and unobscured', details);
        return details;
      } finally { await context.close(); }
    });
    await check('T-45', 'AC-19', 'Guitar sizes/source selection and physical pixel sufficiency', async () => {
      const cases=[];
      for (const width of widths) for (const dpr of [1,2]) {
        const {context,page}=await pageFor(width,{deviceScaleFactor:dpr});
        try {
          const im=page.locator('.hobby-photo img');
          await im.scrollIntoViewIfNeeded(); await im.evaluate(e=>e.decode());
          const info=await im.evaluate(e=>({width:innerWidth,dpr:devicePixelRatio,renderedWidth:e.getBoundingClientRect().width,
            sizes:e.sizes,source:new URL(e.currentSrc).pathname,fit:getComputedStyle(e).objectFit,complete:e.complete}));
          const declared=info.sizes.split(',').at(-1).trim();
          info.expectedSlot=width<768?84:width<1200?104:116;
          info.bytes=fs.statSync(path.join(src,info.source.slice(1))).size;
          info.physicalPixels=Number(info.source.match(/-(\d+)\.webp$/)[1]);
          info.pass=info.complete && info.renderedWidth===info.expectedSlot && info.source.endsWith('guitar-480.webp') &&
            info.physicalPixels>=info.renderedWidth*dpr && (phase==='before'||declared==='116px');
          cases.push(info);
        } finally {await context.close();}
      }
      verify(cases.every(c=>c.pass),'Existing 480px guitar must cover actual display/DPR without unnecessarily selecting 960px',cases);
      return cases;
    });
    if (phase === 'after') {
      await check('T-42','AC-16','Forward/reverse keyboard visibility including sticky-header hit tests',async()=>{
        const cases=[];
        for(const width of widths) for(const locale of locales) for(const expanded of [false,true]) {
          const {context,page}=await pageFor(width);
          try {
            await page.locator(`[data-locale=${locale}]`).click();
            // Open disclosure menu to include all controls and exercise the larger measured header.
            const menu=page.locator('[data-testid=menu]');
            if(await menu.isVisible()) await menu.click();
            if(expanded) await page.locator('[data-subject-action=expand]').click();
            await page.locator('.skip-link').focus();
            const expected=await page.locator('a,button,summary').evaluateAll(es=>es.filter(e=>!e.disabled&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').length);
            const directionResults=[];
            for(const key of ['Tab','Shift+Tab']) {
              const seen=new Set(), failures=[];let inspected=0;
              for(let i=0;i<expected+3;i++) {
                await page.keyboard.press(key); await frames(page);
                const s=await visibility(page);
                if(['A','BUTTON','SUMMARY'].includes(s.tag)) {
                  inspected++;seen.add(s.key);
                  if(!clear(s)||s.outline!=='solid'||s.outlineWidth<3) {delete s.key;failures.push(s);}
                }
                if(seen.size===expected)break;
              }
              directionResults.push({direction:key,expected,traversed:seen.size,inspected,failures});
            }
            const record={width,locale,expanded,menuOpen:width<1200,directions:directionResults};
            cases.push(record);
            verify(directionResults.every(d=>d.traversed===expected&&!d.failures.length),'Every focused control must be in viewport, hit-test visible and clear of header',record);
          } finally {await context.close();}
        }
        return cases;
      });
      await check('T-43','AC-09','Affected anchor alignment, locale/focus restoration, menu and history',async()=>{
        const cases=[];
        for(const width of widths) {
          const {context,page}=await pageFor(width);
          try {
            const anchors=[];
            for(const id of ['intro','education','subjects','activities','projects','plans','contact','privacy']) {
              await destination(page,id);
              const s=await visibility(page);
              // Near document end, native scroll clamping is valid; heading must still be visible.
              verify(clear(s),'Anchor heading must stay below header and visible',{width,id,state:s});
              assert.equal(new URL(page.url()).hash,'#'+id);anchors.push({id,top:s.rect.top,headerBottom:s.header.bottom});
            }
            await destination(page,'subjects');
            await page.locator('details[data-category=g1] summary').press('Enter');
            for(const locale of ['ru','kk','en']) {
              const before=await page.locator('#subjects').evaluate(e=>e.getBoundingClientRect().top);
              await page.locator(`[data-locale=${locale}]`).click();
              assert.equal(await page.locator('html').getAttribute('lang'),locale);
              assert.equal(await page.evaluate(()=>document.activeElement.dataset.locale),locale);
              assert.equal(await page.locator('details[data-category=g1]').getAttribute('open'),'');
              const after=await page.locator('#subjects').evaluate(e=>e.getBoundingClientRect().top);
              assert.ok(Math.abs(after-before)<2,JSON.stringify({width,locale,before,after}));
            }
            const menu=page.locator('[data-testid=menu]');
            if(await menu.isVisible()) {await menu.click();await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.equal(await menu.evaluate(e=>e===document.activeElement),true);}
            await destination(page,'education');await destination(page,'projects');
            await page.goBack();await frames(page);assert.equal(new URL(page.url()).hash,'#education');
            await page.goForward();await frames(page);assert.equal(new URL(page.url()).hash,'#projects');
            cases.push({width,anchors,localeSectionAndFocus:true,openState:true,escapeFocus:true,backForwardFragments:true});
          } finally {await context.close();}
        }
        return cases;
      });
      await check('T-46','AC-19','Empty-cache DPR1/DPR2 authored performance and runtime checks',async()=>{
        const cases=[];
        for(const width of widths) for(const dpr of [1,2]) {
          const {context,page}=await pageFor(width,{deviceScaleFactor:dpr});
          try {
            const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
            // Fresh navigation in a fresh context, no-store local server; collect initial load errors too.
            const failed=[];page.on('requestfailed',r=>failed.push(new URL(r.url()).pathname));
            await page.reload({waitUntil:'networkidle'});
            const measure=()=>page.evaluate(()=>{const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(e=>e.name.startsWith(location.origin));return {requests:entries.length,decodedBytes:entries.reduce((s,e)=>s+e.decodedBodySize,0),resources:entries.map(e=>({path:new URL(e.name).pathname,bytes:e.decodedBodySize}))};});
            const initial=await measure();
            for(const im of await page.locator('img').all()){await im.scrollIntoViewIfNeeded();await im.evaluate(e=>e.decode());}
            await frames(page);const allSections=await measure();
            const guitar=await page.locator('.hobby-photo img').evaluate(e=>({renderedWidth:e.getBoundingClientRect().width,source:new URL(e.currentSrc).pathname}));
            assert.equal(guitar.renderedWidth,width<768?84:width<1200?104:116);
            assert.ok(guitar.source.endsWith('guitar-480.webp') && guitar.renderedWidth*dpr<=480);
            const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
            const item={width,dpr,initial,allSections,guitar,errors,failed,overflow};cases.push(item);
            verify([initial,allSections].every(m=>m.requests<=10&&m.decodedBytes>0&&m.decodedBytes<=1048576)&&!errors.length&&!failed.length&&!overflow,'Existing performance/request budgets and normal runtime must pass',item);
          } finally {await context.close();}
        }
        return cases;
      });
    }
  } finally {
    const authored=['index.html','assets/styles.css','assets/main.js','assets/navigation.js','assets/localization.js','content/translations.js'];
    const report={date:new Date().toISOString(),timezone:'Asia/Qyzylorda',phase,baseline:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
      browser:await browser.version(),node:process.version,playwright:require('playwright/package.json').version,headless:true,
      originalReproduction:'Synthetic origin route serving current local source, matching original review; other checks use a loopback no-store HTTP server.',
      sourceHashes:Object.fromEntries(authored.map(f=>[f,hash(path.join(src,f))])),
      imageHashes:Object.fromEntries(fs.readdirSync(path.join(src,'assets/images')).filter(f=>f.endsWith('.webp')).map(f=>[f,hash(path.join(src,'assets/images',f))])),
      results,passed:results.filter(r=>r.result==='PASS').length,failed:results.filter(r=>r.result==='FAIL').length};
    fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
    console.log(JSON.stringify({output,phase,passed:report.passed,failed:report.failed,results:results.map(({test_id,result,actual})=>({test_id,result,...(result==='FAIL'?{actual}: {})}))}));
    await browser.close();await new Promise(resolve=>server.close(resolve));if(report.failed)process.exitCode=1;
  }
})().catch(e=>{console.error(e.message);server.close();process.exitCode=2;});
