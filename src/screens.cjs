const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});
 p.on('pageerror',e=>console.error(e));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))});
 await p.goto(require('node:url').pathToFileURL(path.resolve('index.html')).href);
 await p.waitForTimeout(400);
 const snap=async name=>p.screenshot({path:'checks/'+name+'.png'});
 await snap('desktop');
 console.log(await p.evaluate(()=>({dims:state.map(s=>[s.feed.scrollHeight,s.feed.clientHeight]),missing:[...new Set([...document.querySelectorAll('use')].filter(u=>!document.querySelector(u.getAttribute('href'))).map(u=>u.getAttribute('href')))]})));
 for(let n=1;n<6;n++){await p.evaluate(n=>state.forEach(s=>s.feed.scrollTop=n*(s.feed.clientHeight-30)),n);await p.waitForTimeout(80);await snap('scroll'+n)}
 await p.evaluate(()=>state.forEach(s=>s.feed.scrollTop=9999));await p.waitForTimeout(100);await snap('end');
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(200);
 for(let n=0;n<3;n++){
 await p.evaluate(n=>{display(n);state[n].feed.scrollTop=0;changeSlide(state[n],0)},n);
 await p.waitForTimeout(100);await snap('mobile'+n)
 }
 await p.click('#parts');await snap('parts');
 }finally{await browser.close()}
})();
