// Run from dx/ with node editions/build.cjs. No changes are made to the original shop.
const fs=require('node:fs'), sharp=require('sharp');
const read=p=>fs.readFileSync(p,'utf8');
const files=['covers','stories','features','trades','stock','icons','catalog'];
(async()=>{
 const styles=await Promise.all(files.map(async name=>{
   const path=name==='catalog'?'assets/catalog.png':'editions/images/'+name+'.png';
   // Deliver compact, full-resolution, embedded WebP sheets to the browser.
   const buffer=await sharp(path).webp({quality:91,effort:5,smartSubsample:true}).toBuffer();
   return '.art.'+name+'{background-image:url(data:image/webp;base64,'+buffer.toString('base64')+')}'
 }));
 const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1,viewport-fit=cover">
<title>鼎翔五金 · 首页设计 04 — 06</title><style>
${read('editions/design.css')}
${styles.join('\n')}
</style></head><body>
${read('assets/icons.svg')}
<header id="bar"><div class="brand"><b>DX</b> 鼎翔五金 <span>首页设计</span></div>
<nav class="switch" aria-label="选择方案"></nav>
<button id="sync" aria-pressed="false"></button>
</header>
<main id="show"></main>
<script>
${read('editions/home.js')}
</script>
</body></html>`;
 fs.writeFileSync('new.html',html);
 console.log('new.html', (Buffer.byteLength(html)/1048576).toFixed(2),'MiB');
})();
