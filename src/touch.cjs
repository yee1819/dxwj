const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:375,height:812},deviceScaleFactor:2});
 const c=await p.context().newCDPSession(p);
 const gesture=async(x,y,dx,dy)=>{
   const emit=(type,points)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:points});
   await emit('touchStart',[{x,y}]);
   for(let i=1;i<=13;i++){
    await emit('touchMove',[{x:x+dx*i/13,y:y+dy*i/13}]);await p.waitForTimeout(10)
   }
   await emit('touchEnd',[]);await p.waitForTimeout(550);
 };
 await p.goto(url);await p.waitForTimeout(100);
 await gesture(314,236,-213,2);assert.equal(await p.evaluate(()=>state[0].slide),1);
 await gesture(179,277,0,-186);assert.ok(await p.evaluate(()=>state[0].feed.scrollTop>100&&state[0].overlay.hidden));
 await p.tap('.column:visible .tabs [data-do="jump:fresh"]');await p.waitForTimeout(900);
 await gesture(302,304,-215,0);
 assert.ok(await p.evaluate(()=>$('.rail',state[0].col).scrollLeft>50));
 for(let n=0;n<3;n++){
  await p.tap('.themes [data-do="mode:'+n+'"]');
  if(n===2)await p.tap('.column:visible .close');
  await p.tap('.column:visible .tabs [data-do="jump:top"]');await p.waitForTimeout(850);
  for(let i=0;i<8;i++){
    if(await p.evaluate(()=>{let f=state[current].feed;return f.scrollHeight-f.clientHeight-f.scrollTop<3}))break;
    await gesture(211,635,1,-377);
  }
  await p.waitForFunction(()=>{const f=state[current].feed;return f.scrollHeight-f.clientHeight-f.scrollTop<3},null,{timeout:2000});
  assert.ok(await p.evaluate(()=>{const col=state[current].col;return $('.address',col).getBoundingClientRect().bottom<$('.fixedfooter',col).getBoundingClientRect().top}));
  await p.tap('.column:visible .top');await p.waitForTimeout(1050);
  assert.ok(await p.evaluate(()=>state[current].feed.scrollTop===0));
  console.log('touch end and top passed',n)
 }
 }finally{await browser.close()}
})();
