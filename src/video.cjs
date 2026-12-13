const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 try{
 const page=await browser.newPage();
 const scenes=fs.readFileSync('assets/scenes.png').toString('base64');
 const out=await page.evaluate(async png=>{
  const scene=new Image();scene.src='data:image/png;base64,'+png;await scene.decode();
  const canvas=document.createElement('canvas');canvas.width=960;canvas.height=540;const c=canvas.getContext('2d');
  const stream=canvas.captureStream(24),chunks=[];
  const recorder=new MediaRecorder(stream,{mimeType:'video/mp4;codecs=avc1.42001f',videoBitsPerSecond:1800000});
  recorder.ondataavailable=e=>chunks.push(e.data);
  const done=new Promise(r=>recorder.onstop=r);
  const frames=[['鼎翔五金供应链','五金工具  /  工业耗材  /  仓储周转'],['手动工具','扳手、钳具与螺丝批'],['切割耗材','核对规格，按需选购'],['仓储周转','多款周转筐，按尺寸选购']];
  const start=performance.now();recorder.start();
  await new Promise(resolve=>{
   function draw(){
    const t=(performance.now()-start)/1000;if(t>=12){resolve();return}
    const i=Math.floor(t/3),u=t%3,idx=[0,1,3,2][i];
    c.drawImage(scene,(idx%2)*768+2,Math.floor(idx/2)*512+41,764,430,0,0,960,540);
    const g=c.createLinearGradient(0,90,0,540);g.addColorStop(0,'#03132400');g.addColorStop(1,'#031324ef');c.fillStyle=g;c.fillRect(0,0,960,540);
    c.save();c.globalAlpha=Math.min(1,u*4,(3-u)*4);c.translate(48,408+18*Math.max(0,1-u*2.5)**2);
    c.fillStyle='#ff731f';c.fillRect(0,-91,62,6);c.fillStyle='#fff';c.font='bold 49px Microsoft YaHei';c.fillText(frames[i][0],0,-14);c.font='26px Microsoft YaHei';c.fillText(frames[i][1],0,39);c.restore();
    c.fillStyle='#ffffffda';c.font='bold 19px Arial';c.fillText('DX   /   0'+(i+1),834,453);
    c.fillStyle='#ff731f';c.fillRect(0,534,t*80,6);requestAnimationFrame(draw)
   }draw()
  });
  recorder.stop();await done;
  const file=new FileReader();const url=new Promise(r=>file.onload=()=>r(file.result));file.readAsDataURL(new Blob(chunks));return (await url).split(',')[1];
 },scenes);
 fs.writeFileSync('assets/showcase.mp4',Buffer.from(out,'base64'));
 }finally{await browser.close()}
})();
