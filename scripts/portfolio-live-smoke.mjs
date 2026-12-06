import { chromium, webkit } from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const root='https://nataliastachowiak-bit.github.io/Natalia-Stachowiak/';
await fs.mkdir('qa-portfolio',{recursive:true});
const results=[];
const routes=['','about','how-i-work','journey','projects','projects/aspm-ai','certificates','contact','book','privacy','projects/circulartwin-ai','projects/ai-building-concept','projects/ecomargin-ai','projects/environix','projects/gain','projects/streetlife','projects/vinyl-ai','projects/dine-ease','projects/resourceloop-ai'];
for(const [engine,browserType,width] of [['chromium',chromium,1440],['chromium',chromium,1366],['chromium',chromium,390],['webkit',webkit,320]]){
 const browser=await browserType.launch({headless:true});
 const ctx=await browser.newContext({viewport:{width,height:width===1366?768:900},locale:'de-DE'});
 const page=await ctx.newPage();
 for(const route of routes){
  const name=engine+'-'+width+'-'+(route.replaceAll('/','-')||'home');
  const errors=[];const listener=e=>errors.push(e.message);page.on('pageerror',listener);
  try{
   const response=await page.goto(root+(route?route+'/':'')+'?qa='+Date.now(),{waitUntil:'domcontentloaded'});
   assert.ok(response?.ok(),'HTTP status '+response?.status());
   await page.locator('h1').first().waitFor({state:'visible',timeout:20000});
   await page.evaluate(async()=>{for(const img of document.images)img.loading='eager';await Promise.race([Promise.allSettled([...document.images].map(i=>i.decode())),new Promise(r=>setTimeout(r,7000))]);});
   const info=await page.evaluate(()=>({title:document.title,overflow:document.documentElement.scrollWidth>innerWidth+3,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getClientRects().length).map(i=>i.currentSrc||i.src),description:document.querySelector('meta[name="description"]')?.content||'',navigationMs:Math.round(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd||0)}));
   assert.ok(!info.overflow,'horizontal overflow');
   assert.deepEqual(info.broken,[],'broken visible images');
   assert.deepEqual(errors,[],'JavaScript errors');
   assert.ok(info.title&&info.description,'missing SEO title/description');
   if(!route){
    await page.locator('a[href$="/projects/aspm-ai"]').filter({hasText:'ASPM AI'}).first().waitFor();
    await page.locator('a[href$="/projects#resourceloop"]').filter({hasText:'ResourceLoop AI'}).first().waitFor();
    assert.equal(await page.locator('#how-i-work-heading').count(),0,'duplicate methodology on home');
    assert.equal(await page.locator('aside[aria-label="Portfolio release"]').count(),0,'visible release stamp');
    assert.ok(await page.locator('main a[href$="/contact"]').count(),'contact CTA missing');
    const order=await page.locator('main a').evaluateAll(links=>links.map(a=>a.textContent||''));
    assert.ok(order.findIndex(x=>x.includes('ResourceLoop AI')) < order.findIndex(x=>x.includes('ASPM AI')),'ResourceLoop must be first');
    if(width>=1024){const layout=await page.locator('main section').first().evaluate(el=>({image:el.querySelector('img')?.getBoundingClientRect().left,heading:el.querySelector('h1')?.getBoundingClientRect().left}));assert.ok(layout.image<layout.heading,'portrait not on left');}
    await page.locator('main a[href$="/how-i-work"]').first().waitFor();
    assert.ok(await page.locator('main a[href$="/projects#resourceloop"]').first().innerText(),'featured case missing');
   }
   if(route==='projects'){const img=page.locator('#aspm-ai img').first();await img.waitFor();assert.ok((await img.getAttribute('src')).includes('13_28_08.webp'),'new ASPM artwork not referenced');}
   if(route==='book'){const cover=page.locator('img[alt*="Original Buchcover"]');await cover.waitFor();assert.ok(await cover.evaluate(i=>i.complete&&i.naturalWidth>0),'book cover failed');const qr=page.locator('img[alt*="QR-Code"]');await qr.waitFor();assert.ok(await qr.evaluate(i=>i.complete&&i.naturalWidth>0),'book QR failed');assert.ok(await page.locator('a[href="https://www.instagram.com/frau_en_power2026/"]').count(),'Instagram link missing');}
   const geometry=await page.evaluate(()=>({viewportHeight:innerHeight,pageHeight:document.documentElement.scrollHeight,verticalOverflow:Math.max(0,document.documentElement.scrollHeight-innerHeight)}));
   Object.assign(info,geometry);console.log('HEIGHT | '+name+' | '+JSON.stringify(geometry));
   if(route==='certificates'&&width<=480){assert.equal(await page.locator('.edition-shelf-albums').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),1,'mobile records not stacked');}
   if(route==='journey'){assert.equal(await page.locator('.journey-waypoint').count(),6);for(let n=0;n<6;n++){await page.locator('.journey-waypoint').nth(n).click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});}}
   if(route==='how-i-work'){await page.locator('#how-i-work-heading').waitFor();const enterprise=page.locator('details').filter({has:page.locator('#enterprise-transformation')});await enterprise.locator('summary').click();await page.locator('#enterprise-heading').waitFor();}
   if(route==='projects'){for(const url of ['https://aspm-ai.onrender.com/','https://natflixgain.base44.app','https://dine-ease-automaton.lovable.app'])assert.ok(await page.locator('a[href="'+url+'"]').count(),'missing product link '+url);}
   if(route==='projects/resourceloop-ai'){await page.locator('details#resourceloop[open]').waitFor();}
   if(route.startsWith('projects/')&&route!=='projects/resourceloop-ai'){
    assert.ok(await page.locator('main a[href$="/projects"]').count(),'missing return to projects');

    const chapters=page.locator('details:has(> summary):has(> section)');
    for(let i=0;i<await chapters.count();i++){
      const chapter=chapters.nth(i),summary=chapter.locator(':scope > summary'),body=chapter.locator(':scope > section');
      await summary.click();await body.waitFor({state:'visible',timeout:5000});
      assert.ok(await body.innerText(),'empty chapter '+i);
      await summary.click();await body.waitFor({state:'hidden',timeout:5000});
    }
    assert.ok(await chapters.count()>0,'missing case study chapters');
    console.log('CHAPTERS | '+name+' | '+await chapters.count());
   }
   if(route==='projects'){
    const detail=page.locator('details#resourceloop');
    await detail.locator('summary').first().click();assert.notEqual(await detail.getAttribute('open'),null);
    await detail.locator('summary').first().click();assert.equal(await detail.getAttribute('open'),null);
    await page.locator('#resourceloop-product-tile a[href$="#resourceloop"]').first().click();
    await detail.locator(':scope > div').waitFor({state:'visible',timeout:5000});
    await detail.locator('summary').first().click();
   }
   if(route==='certificates'){
    await page.locator('.edition-album-button').first().click();
    await page.locator('.edition-details').waitFor({state:'visible'});
    const cert=page.locator('.edition-cert-actions button').first();await cert.click();
    await page.getByRole('dialog').waitFor({state:'visible'});
    const dialog=page.getByRole('dialog');await dialog.getByRole('button',{name:/schließen|close|zamknij/i}).first().click();
    await dialog.waitFor({state:'hidden'});
   }
   if(route==='about'){
    const story=page.locator('button[aria-haspopup="dialog"]').first();await story.click();
    const dialog=page.getByRole('dialog');await dialog.waitFor({state:'visible'});await page.keyboard.press('Escape');
    if(await dialog.isVisible())await dialog.getByRole('button',{name:/schließen|close|zamknij/i}).first().click();
    await dialog.waitFor({state:'hidden'});
   }
   if(route==='contact'){assert.ok(await page.locator('a[href^="mailto:"]').count());assert.ok(await page.locator('a[href^="tel:"]').count());}
   assert.deepEqual(errors,[],'JavaScript errors after interaction');
   if(width===1440){
    const urls=await page.locator('a[href]').evaluateAll(els=>[...new Set(els.map(a=>a.href).filter(h=>h.startsWith(location.origin+'/Natalia-Stachowiak/')&&!h.includes('#')))]);
    const broken=[];
    for(const url of urls){try{const res=await ctx.request.get(url,{timeout:15000});if(!res.ok())broken.push(url+' HTTP '+res.status());else if(/\.pdf(?:\?|$)/i.test(url)&&!(res.headers()['content-type']||'').includes('pdf'))broken.push(url+' unexpected PDF content type');}catch(e){broken.push(url+' '+String(e));}}
    assert.deepEqual(broken,[],'broken internal links');
   }
   await page.screenshot({path:'qa-portfolio/'+name+'.png',fullPage:false});
   results.push({name,pass:true,...info});console.log('PASS | '+name);
  }catch(e){results.push({name,pass:false,error:String(e)});console.log('FAIL | '+name+' | '+e);await page.screenshot({path:'qa-portfolio/'+name+'-failure.png'}).catch(()=>{});}
  finally{page.off('pageerror',listener);}
 }
 await browser.close();
}
await fs.writeFile('qa-portfolio/report.json',JSON.stringify(results,null,2));
console.log('RESULT: '+results.filter(x=>x.pass).length+'/'+results.length);
if(results.some(x=>!x.pass))process.exitCode=1;
