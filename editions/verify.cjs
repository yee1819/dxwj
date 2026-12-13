const assert=require('node:assert/strict'),{chromium}=require('playwright'),url=require('node:url').pathToFileURL(require('node:path').resolve('new.html')).href;
const fs=require('node:fs'),crypto=require('node:crypto');
const errors=[];
async function setup(b,config){
 const p=await b.newPage(config);
 p.setDefaultTimeout(3500);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(!/^(file:|data:|blob:)/.test(r.url()))errors.push(r.url().slice(0,90))});
 await p.goto(url);return p;
}
(async()=>{
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync('index.html')).digest('hex').toUpperCase(),'170B3596E14D72AA4D8C31A3EDCC9C6D453DA76C4E7AC89C701F39440F01A2FE');
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await setup(b,{viewport:{width:1366,height:840},reducedMotion:'reduce'});
 assert.equal(await p.locator('.design:visible').count(),3);
 const info=await p.evaluate(()=>views.map(d=>[d.feed.scrollHeight,d.feed.clientHeight,all('section',d.feed).length,all('.art',d.node).length]));
 console.log('scroll height, view height, sections, assets',info);
 assert.ok(info.every(([h,c,n])=>h>c*4&&n>=9));
 const links=await p.evaluate(()=>{
 const issues=[];let sum=0;
 for(const d of views){
  const buttons=all('[data-to]',d.node);
  for(const el of buttons){
   sum++;const a=el.dataset.to,[cmd,k]=a.split(':');
   if(cmd==='view'||cmd==='slide')continue;
   if(cmd==='goto'){
    if(k!=='top'&&!one('[data-section="'+k+'"]',d.feed))issues.push(a);
   }else if(cmd==='job'){
    activate(d,a);
    const current=all('.receipt button',d.node).map(el=>Number(el.dataset.to.split(':')[1]));
    if(JSON.stringify(current)!==JSON.stringify(trades[k][2]))issues.push(a)
   }else {
    activate(d,a);
    if(d.veil.hidden||d.drawer.innerText.includes('undefined'))issues.push(a);
    closePanel(d);
   }
  }
  all('use',d.node).forEach(el=>{if(!one(el.getAttribute('href')))issues.push(el.getAttribute('href'))});
  all('.art',d.node).forEach(el=>{if(getComputedStyle(el).backgroundImage==='none')issues.push(el.className)});
 }
 return {issues,sum};
 });
 assert.deepEqual(links.issues,[]);console.log('buttons and assets passed',links.sum);
 await p.mouse.move(250,321);await p.mouse.wheel(0,420);await p.waitForTimeout(250);
 const pos=()=>p.evaluate(()=>views.map(d=>d.feed.scrollTop/(d.feed.scrollHeight-d.feed.clientHeight)));
 const r=await pos();assert.ok(r[0]>.05&&r[1]===0&&r[2]===0);
 await p.click('#sync');await p.waitForTimeout(80);
 const synced=async()=>{const f=await pos();assert.ok(Math.max(...f)-Math.min(...f)<.001,'sync '+JSON.stringify(f))};
 await synced();
 await p.mouse.move(710,416);await p.mouse.wheel(0,813);await p.waitForTimeout(280);await synced();
 await p.locator('.d2.design .capsule').click();await p.locator('.d2.design .toc button').last().click();await p.waitForTimeout(180);await synced();
 assert.ok((await pos()).every(y=>y>.999));
 await p.click('.d1.design .up');await p.waitForTimeout(120);await synced();
 await p.click('#sync');
 for(const width of [320,360,390,430,540,769,976,1024,1152,1366,1920]){
  await p.setViewportSize({width,height:810});await p.waitForTimeout(90);
  for(let i=0;i<3;i++){
   const mismatch=await p.evaluate(t=>{
    show(narrow.matches?t:-1);
    const n=views[t].node;
    return [n,one('#bar'),one('.feed',n),...all('section,.heading,.prodInfo b,.catnav button,.receipt button,.compareBox button,.quick button,.tradeTile small',n)]
     .filter(el=>el.clientWidth+1<el.scrollWidth&&el.clientWidth>0).map(el=>[el.className,el.textContent.slice(0,19),el.clientWidth,el.scrollWidth])
   },i);
   assert.deepEqual(mismatch,[],'width '+width+' theme '+i+' '+JSON.stringify(mismatch))
  }
 }
 console.log('independent scrolling, sync and 11 widths passed');
 await p.close();
 const m=await setup(b,{viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const c=await m.context().newCDPSession(m);
 const gesture=async(x,y,dx,dy)=>{
  const emit=(type,points)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  await emit('touchStart',[{x,y}]);
  for(let i=1;i<=10;i++){await emit('touchMove',[{x:x+dx*i/10,y:y+dy*i/10}]);await m.waitForTimeout(12)}
  await emit('touchEnd',[]);await m.waitForTimeout(450);
 };
 const tap=sel=>m.locator('.design:visible').locator(sel).first().tap();
 for(let i=0;i<3;i++){
  await m.tap('.switch .d'+i);
  await gesture(291,173,-146,0);assert.equal(await m.evaluate(()=>views[active].index),1);
  await tap('.dots button');await m.waitForTimeout(420);
  assert.equal(await m.evaluate(()=>views[active].index),0);
  if(i===1){
   for(const n of [0,2,3,1,4,5]){
    await tap('[data-to="job:'+n+'"]');
    assert.equal(await m.evaluate(()=>one('.workpic b').innerText),await m.evaluate(n=>trades[n][0],n))
   }
   await tap('.search');await m.fill('.field input','切割片');assert.equal(await m.locator('.results .product').count(),2);await tap('.results .product');await tap('.back');assert.equal(await m.inputValue('.field input'),'切割片');await tap('.close');
  }
  await gesture(162,274,4,-180);
  assert.ok(await m.evaluate(()=>views[active].feed.scrollTop>40&&views[active].veil.hidden));
  for(let k=0;k<8;k++){
   const h=await m.evaluate(()=>{const f=views[active].feed;return f.scrollHeight-f.clientHeight-f.scrollTop});
   if(h<3)break;
   await gesture(175,645,3,-380)
  }
  assert.ok(await m.evaluate(()=>{const v=views[active];return v.feed.scrollHeight-v.feed.clientHeight-v.feed.scrollTop<3&&one('.address',v.node).getBoundingClientRect().bottom<=one('.bottom',v.node).getBoundingClientRect().top}));
  await tap('.up');await m.waitForTimeout(1150);
  assert.equal(await m.evaluate(()=>views[active].feed.scrollTop),0);
  console.log('touch passed',i);
 }
 assert.deepEqual(errors,[]);
 console.log('Original file intact. No external requests or errors.');
 }finally{await b.close()}
})();
