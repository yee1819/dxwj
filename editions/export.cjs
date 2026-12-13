const {chromium}=require('playwright'), {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
const url=pathToFileURL(path.resolve('new.html')).href;
const check='editions/qa/',out='首页长图/';
const names=['04-信赖蓝','05-松柏绿','06-工程黄'];
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1440,height:960},deviceScaleFactor:1,reducedMotion:'reduce'});
  p.on('pageerror',err=>console.error('page error',err));
  await p.goto(url);await p.waitForTimeout(400);
  const shot=(name)=>p.screenshot({path:check+name+'.png'});
  await shot('desktop');
  console.log(await p.evaluate(()=>views.map(d=>[d.feed.clientWidth,d.feed.clientHeight,d.feed.scrollHeight])));
  for(let i=1;i<=6;i++){
   await p.evaluate(i=>views.forEach(v=>v.feed.scrollTop=i/6*(v.feed.scrollHeight-v.feed.clientHeight)),i);
   await p.waitForTimeout(100);await shot('view'+i);
  }
  await p.close();
  const v=await b.newPage({viewport:{width:375,height:812},deviceScaleFactor:2,reducedMotion:'reduce',isMobile:true,hasTouch:true});
  await v.goto(url);
  await v.addStyleTag({content:'body,main.solo,.design,.device,.feed{height:auto!important;max-height:none!important;overflow:visible!important;display:block!important}#bar,.up,.caption,.design[hidden]{display:none!important}main.solo{width:375px!important;padding:0!important}.device{box-shadow:none;border-radius:0}.flow{overflow:hidden}html,body{width:375px;background:#fff}.bottom{height:55px}'}); 
  fs.mkdirSync(out,{recursive:true});
  for(let i=0;i<3;i++){
   console.log('export',i,await v.evaluate(i=>{show(i);return document.body.scrollHeight},i));
   await v.waitForTimeout(220);
   await v.screenshot({fullPage:true,path:out+names[i]+'.png'});
  }
  const preview=await b.newPage({viewport:{width:975,height:3200}});
  await preview.setContent('<style>body{margin:0;background:#ddd;display:flex;align-items:flex-start;gap:9px}img{width:319px}</style>'+names.map(n=>'<img src="data:image/png;base64,'+fs.readFileSync(out+n+'.png').toString('base64')+'">').join(''));
  await preview.screenshot({path:check+'overview.png',fullPage:true});
 }finally{await b.close()}
})();
