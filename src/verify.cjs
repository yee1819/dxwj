const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href;
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const errors=[];
 try{
 const p=await browser.newPage({viewport:{width:1366,height:820},reducedMotion:'reduce'});
 p.setDefaultTimeout(3500);p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(!/^(file:|data:|blob:)/.test(r.url()))errors.push(r.url())});
 await p.goto(url);
 const snap=name=>p.screenshot({path:'checks/'+name+'.png'});
 const check=async (fn,msg)=>assert.ok(await p.evaluate(fn),msg);
 await check(()=>state.every(s=>s.feed.scrollHeight>2400&&s.feed.scrollWidth<=s.feed.clientWidth+1),'scroll height');
 await p.mouse.move(256,430);await p.mouse.wheel(0,460);await p.waitForTimeout(300);
 await check(()=>state[0].feed.scrollTop>300&&!state[1].feed.scrollTop&&!state[2].feed.scrollTop,'isolated scrolling');
 await p.click('.column.theme0 .top');await p.waitForTimeout(100);
 await check(()=>!state[0].feed.scrollTop,'back to top');
 for(const n of [1,2,0]){
 for(let i=0;i<3;i++)await p.click('.column.theme'+i+' [data-do="slide:'+n+'"]');
 await p.waitForTimeout(60);await snap('carousel'+n);
 }
 for(let t=0;t<3;t++){
  const col=p.locator('.column.theme'+t);
  const click=sel=>col.locator(sel).first().click();
  await click('.tabs button');
  for(let n=0;n<16;n++){
    await p.click('#parts');
    const part=col.locator('.partgrid button').nth(n);
    const act=await part.getAttribute('data-do');
    await part.click();
    if(n===0||n===8){
     assert.equal(await col.locator(n===0?'input':'.popart').count(),1);
     await click('.close');
    }else{
     const key=act.split(':')[1];
     await p.waitForFunction(([t,key])=>{const s=state[t],el=s.feed.querySelector('[data-key="'+key+'"]'),a=el.getBoundingClientRect(),b=s.feed.getBoundingClientRect();return a.top>=b.top-2&&a.top<b.bottom-24&&s.overlay.hidden},[t,key]);
    }
  }
  console.log('16 component links passed, theme',t);
 }
 await p.click('.column.theme0 .poster');
 await p.waitForFunction(()=>document.querySelector('video').currentTime>.25);
 console.log('video',await p.evaluate(()=>{const v=$('video');return [v.videoWidth,v.videoHeight,v.currentTime,v.duration,v.error]}));
 await snap('video');
 await p.click('.column.theme0 .tabs button');
 await p.waitForTimeout(150);
 await check(()=>$('video').paused,'video visibility');
 for(const w of [320,375,390,430,540,768,981,1024,1280,1920]){
  await p.setViewportSize({width:w,height:w<400?720:880});await p.waitForTimeout(80);
  for(let i=0;i<3;i++){
   await p.evaluate(t=>display(t),i);
   const report=await p.evaluate(t=>{
    const s=state[t];
    return [s.feed,s.col,$('.bar'),...$$('.feed>section,.tabs,.foot,.loginbar,.step,.tiercard,.bundlebox',s.col)].filter(el=>el.clientWidth+1<el.scrollWidth).map(el=>[el.className,el.scrollWidth,el.clientWidth])
   },i);
   assert.deepEqual(report,[],'overflow at '+w+' theme '+i+' '+JSON.stringify(report));
  }
 }
 console.log('width, scroll and offline checks passed');
 await p.setViewportSize({width:390,height:844});await p.reload();
 const mobile=p.locator('.column:visible');
 const tap=sel=>mobile.locator(sel).first().click();
 const action=id=>tap('.sheet [data-do="'+id+'"]');
 await p.click('.themes [data-do="mode:2"]');await snap('welcome');await action('jump:sale');
 await tap('.feed .giftbox');await action('add:2:5');await tap('.close');
 await tap('.foot [data-do=cart]');await check(()=>$('.sheet .cartrow')?.textContent.includes('赠棉纱手套'),'free gift');await action('login');await action('enter');
 await check(()=>login&&count()===5&&line('2').total===1800,'demo login and cart');await tap('.close');
 await tap('.feed .tiercard');await action('add:8:10');await tap('.close');
 await tap('.foot [data-do=cart]');await check(()=>line('8').cost===29,'tier 10');
 await action('minus:8');await check(()=>line('8').cost===32,'tier 9');await action('plus:8');await snap('cart');await tap('.close');
 await tap('.feed .combo .bundlebox');await action('add:combo');await tap('.close');await check(()=>line('combo').cost===43,'bundle price');
 await tap('.feed .pack .bundlebox');await action('add:pack');await tap('.close');await check(()=>line('pack').cost===113,'set price');
 await tap('.searchrow .search');await p.fill('input','DX1003');assert.equal(await mobile.locator('.results .item').count(),1);await tap('.results .itembody');await tap('.back');await check(()=>$('input').value==='DX1003','search state');await tap('.close');
 await tap('.scan');await action('query:6900000001001');assert.equal(await mobile.locator('.results .item').count(),1);await tap('.close');
 await tap('.feed .livebox');await action('follow');await check(()=>follow,'live appointment');
 await tap('.foot [data-do=categories]');await action('category:8');assert.equal(await mobile.locator('.sheet .item').count(),3);await tap('.close');
 await tap('.foot [data-do=quick]');await action('cart');await action('summary');await tap('.close');
 await tap('.foot [data-do=profile]');await action('logout');
 await check(()=>!login,'demo logout');await tap('.foot button');await p.waitForTimeout(100);
 await p.click('.themes [data-do="mode:1"]');await tap('.tabs [data-do="jump:fresh"]');
 await tap('[data-do="rail:1"]');await p.waitForTimeout(700);await check(()=>$('.rail',state[1].col).scrollLeft>0,'horizontal scroll');
 await p.click('.themes [data-do="mode:0"]');await tap('.slide.on');await check(()=>!state[0].overlay.hidden,'banner link');await tap('.close');
 assert.deepEqual(errors,[]);console.log('cart, login, live, navigation, search, checkout preview and themes passed');
 }catch(e){console.error(errors);throw e}finally{await browser.close()}
})();
