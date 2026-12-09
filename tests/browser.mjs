import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
await mkdir('evidence',{recursive:true});
const browser=await chromium.launch({headless:true});
try {
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'networkidle'});
 await page.locator('.grade').first().waitFor();
 assert.equal(await page.locator('.grade').count(),4);
 await page.screenshot({path:'evidence/01-home.png',fullPage:true});
 await page.locator('.grade').first().click();
 await page.locator('.unit').first().click();
 await page.locator('.opt').first().click();
 await page.locator('.fb').waitFor();
 await page.screenshot({path:'evidence/02-answer.png',fullPage:true});
 const points=await page.locator('.hud .pill').nth(1).innerText();
 await page.reload({waitUntil:'networkidle'});
 await page.locator('#resume').click();
 assert.equal(await page.locator('.hud .pill').nth(1).innerText(),points);
 await page.locator('.fb').waitFor();
 await page.locator('#nx').click();
 assert.equal(await page.locator('.track').getAttribute('aria-valuenow'),'1');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready});
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await ctx.setOffline(true);
 await page.reload({waitUntil:'load'});
 await page.locator('#resume').click();
 await page.locator('.opt').first().waitFor();
 await ctx.setOffline(false);
 while(await page.locator('.opt:not(:disabled)').count()){
   await page.locator('.opt:not(:disabled)').first().click();
   await page.locator('#nx').click();
   if(await page.locator('.end').count())break;
 }
 await page.locator('.end').waitFor();
 await page.screenshot({path:'evidence/03-result.png',fullPage:true});
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('hmr:round-v1'))),null);
 for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:844});
   await page.reload({waitUntil:'load'});
   await page.locator('.grade').first().waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow at '+width);
   await page.screenshot({path:'evidence/home-'+width+'.png',fullPage:true});
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: home, answer, resume, offline reload, result, viewport checks; no uncaught page errors');
}finally{await browser.close()}
