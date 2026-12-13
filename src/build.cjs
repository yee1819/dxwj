// Build an offline, portable HTML page. Run with node src/build.cjs.
const fs = require('node:fs');
const read = path => fs.readFileSync(path, 'utf8');
const assets = Object.fromEntries(['catalog','scenes','banners','showcase'].map(name => {
  const video = name === 'showcase';
  const contents = fs.readFileSync('assets/'+name+(video?'.mp4':'.png'));
  return [name, 'data:'+(video?'video/mp4':'image/png')+';base64,'+contents.toString('base64')];
}));
// Chromium caps computed custom properties; use ordinary image declarations for large data URLs.
const css = [
 ['.photo','catalog'],
 ['.slide,.popart','banners'],
 ['.showcase button:before,.poster:before,.livecover:before,.liveart:before,.slide3:before,.slide4:before','scenes']
].map(([selector,key])=>selector+'{background-image:url('+assets[key]+')}').join('\n');
const html = `<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>鼎翔五金 · 商城首页</title>
<style>${read('src/store.css')}
${css}</style></head>
<body>
${read('assets/icons.svg')}
<header class="bar">
  <div class="brand"><b>DX</b>鼎翔五金<span>商城首页</span></div>
  <nav class="themes" aria-label="选择首页风格"></nav>
  <div class="actions"><span>各列可独立下滑 ↓</span><button class="outline" id="parts"></button></div>
</header>
<main></main>
<script>const clip="${assets.showcase}";</script>
<script>${read('src/store.js')}</script>
</body></html>`;
fs.writeFileSync('index.html',html);
console.log('Built index.html, '+(Buffer.byteLength(html)/1048576).toFixed(2)+' MiB');

