import { chromium, webkit } from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const root='https://nataliastachowiak-bit.github.io/Natalia-Stachowiak/';
const engine=process.argv[2]||'chromium';
assert.ok(['chromium','webkit'].includes(engine),'Supported engines: chromium, webkit');
const output='qa-aspm/'+engine;
await fs.mkdir(output,{recursive:true});
const browser=await ({chromium,webkit}[engine]).launch({headless:true});
const ctx=await browser.newContext({viewport:{width:1440,height:900},locale:'de-DE',acceptDownloads:true});
const page=await ctx.newPage();const errors=[];const results=[];
page.on('pageerror',e=>errors.push(e.message));
async function check(name,fn){try{await fn();results.push({name,pass:true});console.log('PASS | '+name)}catch(e){results.push({name,pass:false,error:String(e)});console.log('FAIL | '+name+' | '+e)}}
const expectText=async(locator,text)=>assert.ok((await locator.innerText()).includes(text),text);
try{
await check('Live case study and public demo CTA',async()=>{
 const r=await page.goto(root+'projects/aspm-ai/?qa='+Date.now(),{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);
 const link=page.locator('a[href$="/aspm-ai-demo/"]').first();await link.waitFor({state:'visible',timeout:30000});
 assert.ok(/cockpit|demo/i.test(await link.innerText()));assert.equal(new URL(await link.getAttribute('href'),root).href,root+'aspm-ai-demo/');
 await page.screenshot({path:output+'/01-case-study.png',fullPage:false});
});
await check('Live demo: financial context and separate tool vision',async()=>{
 const r=await page.goto(root+'aspm-ai-demo/?qa='+Date.now());assert.equal(r.status(),200);
 await page.getByRole('heading',{name:'Was soll das Finanzprodukt erreichen?'}).waitFor();
 await expectText(page.locator('#screen'),'Zentraler Ort für das tägliche Management privater Finanzen in Deutschland.');
 await expectText(page.locator('#screen'),'285.000');await expectText(page.locator('#screen'),'15.000');await expectText(page.locator('#screen'),'5,26 %');
 assert.equal(await page.getByText('Einfacher zusammenarbeiten',{exact:true}).count(),0);
 const summary=page.locator('.strategy-summary');
 for(const [index,title,initiative,kpi,count] of [[0,'Kundennutzen und Bindung verbessern','RM-13 · Ausgabenkategorisierung','Kategorisierungsgenauigkeit ≥90 %',3],[1,'Bankpartnerschaften und Wachstum stärken','RM-02 · Integration Großbank A','Konto-Verknüpfungen ≥95 %',4],[2,'Vertrauen und Skalierbarkeit sichern','RM-06 · Sicherheit und Datenschutz','100 % kritische Findings geschlossen',3]]){
  await page.locator('[data-goal="'+index+'"]').click();
  assert.equal(await page.locator('[data-goal][aria-pressed="true"]').count(),1);
  assert.equal(await page.locator('[data-goal="'+index+'"]').getAttribute('aria-pressed'),'true');
  await expectText(summary.locator('h3'),title);
  await expectText(summary,initiative);await expectText(summary,kpi);
  assert.equal(await summary.locator('.strategy-grid > div').first().locator('.strategy-entry').count(),count);
  await summary.screenshot({path:output+'/strategy-'+index+'.png'});
 }
 assert.equal(await page.locator('.role').count(),14);await page.locator('[data-conflict="K3"]').click();await expectText(page.locator('.conflict-focus'),'Bankfristen');await page.screenshot({path:output+'/02-vision.png',fullPage:false});
});
await check('Discovery: six InnoSoft financial P/O topics',async()=>{
 await page.locator('#next').click();assert.equal(await page.locator('.po-card').count(),6);assert.equal(await page.locator('.po-card a[href*="moveToWidget"]').count(),6);assert.equal(await page.locator('.po-card a[href*="1WBQuEtllI8MxDuby5WWJkuPtc3tXwD0t"]').count(),6);
 await expectText(page.locator('#screen'),'Ausgabenkategorisierung');await expectText(page.locator('#screen'),'Integration Großbank A');await expectText(page.locator('.strategy-summary h3'),'Vertrauen und Skalierbarkeit sichern');assert.equal(await page.locator('.po-card .strategy-tag').count(),2);
});
await check('14 WSJF items, live recalculation and selection gate',async()=>{
 await page.locator('#next').click();assert.equal(await page.locator('.item.wsjf').count(),14);assert.equal(await page.locator('.item.wsjf .strategy-tag').count(),3);assert.equal(await page.locator('#score-RM-13').innerText(),'9.67');
 await page.getByLabel('RM-13 Job Size',{exact:true}).selectOption('5');assert.equal(await page.locator('#score-RM-13').innerText(),'5.80');
 await page.getByLabel('RM-13 Job Size',{exact:true}).selectOption('3');
 await page.locator('[data-pick="RM-13"]').click();assert.ok(await page.locator('#next').isDisabled());
 await page.locator('[data-step="3"]').click();await page.getByRole('heading',{name:'Priorisiere 14 Initiativen'}).waitFor();
 await page.locator('#recommend').click();assert.equal(await page.locator('#next').isEnabled(),true);
 await page.screenshot({path:output+'/03-wsjf.png',fullPage:false});
});
await check('Roadmap 7/3/1 and 3 excluded initiatives',async()=>{
 await page.locator('#next').click();assert.equal(await page.locator('.timeline:not(.capacity-table):not(.module-table) tbody tr').count(),11);await page.locator('[data-mode="horizons"]').click();assert.deepEqual(await page.locator('.lane > h3').allTextContents(),['NOW · 7','NEXT · 3','LATER · 1']);
 assert.equal(await page.locator('.lane .panel').count(),11);for(const id of ['RM-04','RM-12','RM-14'])assert.equal(await page.locator('.lane').getByText(id,{exact:false}).count(),0);
 await expectText(page.locator('#screen'),'Bewusst außerhalb der Roadmap');await page.screenshot({path:output+'/04-roadmap.png',fullPage:true});await page.locator('[data-mode="months"]').click();assert.equal(await page.locator('.timeline:not(.capacity-table):not(.module-table) tbody tr').count(),11);assert.equal(await page.locator('.timeline:not(.capacity-table):not(.module-table) tbody tr:first-child td').count(),12);assert.equal(await page.locator('.capacity-table tbody tr').count(),7);assert.equal(await page.locator('.capacity-table tbody tr:first-child td').count(),12);assert.equal(await page.locator('#capacityDetails').getAttribute('open'),null);await page.locator('#capacityDetails summary').click();await page.locator('#extraQA').uncheck();assert.equal(await page.locator('.cap-over').count(),1);await expectText(page.locator('.cap-summary'),'3,4 / 3,0');await page.locator('#extraQA').check();assert.equal(await page.locator('.cap-over').count(),0);await expectText(page.locator('.cap-summary'),'3,4 / 3,5');assert.equal(await page.locator('.timeline:not(.capacity-table):not(.module-table) tbody tr.k1-related').count(),2);assert.equal(await page.locator('.horizon-item').count(),11);assert.deepEqual(await page.locator('.horizon-heading strong').allTextContents(),['7','3','1']);assert.equal(await page.locator('.module-table tbody tr').count(),11);assert.equal(await page.locator('.dependency-card').count(),8);assert.equal(await page.locator('.module-gates>div').count(),4);await page.locator('.module-detail summary').first().click();assert.ok(await page.locator('.module-table').isVisible());
});
await check('JSON export retains context and untested status',async()=>{
 await page.locator('#next').click();assert.equal(await page.locator('.hero a[href*="1nw96ZfMVT8gcFbVQdyQ89B_AiWzLRsTDNAKT9Q69D8E"]').count(),1);assert.equal(await page.locator('#screen a[href*="1nw96ZfMVT8gcFbVQdyQ89B_AiWzLRsTDNAKT9Q69D8E"]').count(),1);assert.equal(await page.locator('a[href*="1GW4zmQ4ZP_cpl9mwoTy1A4K9Vs4n7qmE"]').count(),1);const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#next').click()]);const file=await download.path();const r=JSON.parse(await fs.readFile(file,'utf8'));
 assert.equal(r.case,'InnoSoft Solutions – digitales Finanzprodukt');assert.equal(r.goal,'Vertrauen und Skalierbarkeit sichern');assert.deepEqual(r.strategyFocus.ids,['RM-06','RM-08','RM-11']);assert.equal(r.roadmap.length,11);assert.equal(r.deferred.length,3);assert.equal(r.validation.results,null);assert.equal(r.validation.status,'not_tested');assert.equal(r.presentationFocus.id,'K1');assert.equal(r.capacity.length,7);assert.equal(r.capacity[5].months[5].remaining,0.1);
});
await check('Reset and mobile layout 390 and 320 px',async()=>{
 await page.locator('#reset').click();await page.getByRole('heading',{name:'Was soll das Finanzprodukt erreichen?'}).waitFor();assert.equal(await page.locator('[data-goal="0"]').getAttribute('aria-pressed'),'true');await expectText(page.locator('.strategy-summary h3'),'Kundennutzen und Bindung verbessern');
 for(const width of [390,320]){await page.setViewportSize({width,height:844});await page.locator('[data-step="0"]').click();for(const index of [1,2,0]){await page.locator('[data-goal="'+index+'"]').click();assert.equal(await page.locator('[data-goal="'+index+'"]').getAttribute('aria-pressed'),'true');await expectText(page.locator('.strategy-summary'),['RM-13 · Ausgabenkategorisierung','RM-02 · Integration Großbank A','RM-06 · Sicherheit und Datenschutz'][index]);}for(const s of [0,1,2,3,4]){await page.locator('[data-step="'+s+'"]').click();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'horizontal overflow at '+width+' step '+s);assert.equal(await page.locator('.k1-story').count(),1);await expectText(page.locator('.k1-story'),'KI-Mehrwert')}}
 await page.screenshot({path:output+'/05-mobile.png',fullPage:false});
});
await check('No unhandled JavaScript errors',async()=>assert.deepEqual(errors,[]));
}finally{await fs.writeFile(output+'/report.json',JSON.stringify({engine,results,errors},null,2));await browser.close()}
console.log('RESULT '+engine+': '+results.filter(x=>x.pass).length+'/'+results.length);
if(results.some(x=>!x.pass))process.exitCode=1;