const {chromium}=require(process.env.PLAYWRIGHT || 'playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
    for(const square of [false,true]){
      await page.goto(pathToFileURL(path.resolve('preview.html')).href + (square?'?size=1#square':''));
      await page.evaluate(async()=>{await document.fonts.ready;await document.querySelector('img').decode()});
      const filename='assets/share-'+(square?'square':'cover')+'-v2.jpg';
      await page.locator('main').screenshot({path:filename,type:'jpeg',quality:square?78:79});
    }
    await page.goto(pathToFileURL(path.resolve('preview.html')).href+'?size=180#icon');
    await page.locator('img').evaluate(i=>i.decode());
    await page.locator('main').screenshot({path:'assets/apple-touch-icon-v2.png'});
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
