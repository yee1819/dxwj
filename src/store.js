'use strict';
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>[...root.querySelectorAll(q)];
const icon=(name,size=20)=>'<svg class="ic" width="'+size+'" height="'+size+'" aria-hidden="true"><use href="#i'+name+'"/></svg>';
const btn=(act,body,style='',label='')=>'<button type="button" class="'+style+'" data-do="'+act+'"'+(label?' aria-label="'+label+'"':'')+'>'+body+'</button>';
const arr=(a,fn)=>a.map(fn).join('');
const arrow=icon('ChevronRight',14);
const address='江南区上津路江南物流园';
const goods=[
 ['南威锂电钻','20V · 双电款','电动工具',269,'台'],
 ['百威狮钢丝钳','8 英寸','手动工具',23,'把'],
 ['千里马切割片','107 × 1.2 mm','切割磨具',380,'件'],
 ['铜芯电线','2.5 mm² · 红蓝可选','电线电缆',168,'卷'],
 ['碳钢焊条','3.2 mm · 5 kg','焊接材料',42,'盒'],
 ['六角螺栓套装','M8 × 30 · 100 套','紧固配件',35,'盒'],
 ['白棉纱手套','加厚款 · 12 双','劳保用品',16,'包'],
 ['自锁钢卷尺','5 m × 25 mm','测量工具',12,'把'],
 ['塑料周转筐','60 × 40 × 30 cm','周转收纳',32,'个'],
 ['南威角磨机','100 mm · 有线款','电动工具',168,'台'],
 ['百威狮活动扳手','10 英寸','手动工具',29,'把'],
 ['工地安全帽','黄色 · 可调节','劳保用品',19,'顶'],
 ['螺丝批套装','一字 / 十字 · 4 支','手动工具',36,'套'],
 ['蓝色周转筐','59 × 47 × 37 cm','周转收纳',36,'个'],
 ['镀锌铁丝','1.2 mm · 整卷','紧固配件',58,'卷'],
 ['双层五金工具箱','金属款 · 16 英寸','周转收纳',79,'个']
].map(([name,spec,cat,price,unit],i)=>({name,spec,cat,price,unit,code:'DX'+(1001+i)}));
const all=goods.map((_,i)=>i), hot=[2,0,8,9,1,7], fresh=[13,15,12,3,4,5], picks=[9,10,6,11,14,7],sale=[2,1,7],bought=[2,6,8,5];
const themes=['工业蓝','简约白','活力橙'],focus=['品牌展示','快速补货','活动促销'];
const parts={
 search:['搜索','Search'],hero:['轮播广告','GalleryHorizontalEnd'],nav:['导航图标','LayoutGrid'],
 goods:['商品列表','ShoppingBag'],windows:['图片橱窗','LayoutPanelTop'],film:['视频展示','Video'],
 news:['公告','Megaphone'],text:['文本','AlignLeft'],popup:['开屏弹窗','PanelTop'],address:['地址','MapPin'],
 sale:['限时特价','Timer'],gift:['单品买赠','Gift'],combo:['组合促销','Boxes'],pack:['优惠套餐','Package'],
 bulk:['阶梯价','ChartColumnIncreasing'],live:['直播','Radio']
};
const order=[
 ['hero','services','news','windows','hot','nav','sale','combo','pack','bulk','gift','fresh','live','film','picks','text','address'],
 ['nav','hero','hot','news','bulk','combo','sale','pack','gift','windows','fresh','services','film','live','picks','text','address'],
 ['hero','offers','sale','news','gift','combo','pack','live','bulk','nav','hot','windows','fresh','services','film','picks','text','address']
];
const notices=['鼎翔五金欢迎您，仓库位于江南区上津路江南物流园','登录查看专属价格，常购商品可从「买过」快速查找','积分可兑换工具和耗材，点击查看积分规则'];
const heroData=[
 ['南威锂电工具','新品登场','查看系列','category:0','NANWEI  /  POWER TOOLS'],
 ['常用耗材补货','切割片 · 紧固件 · 劳保用品','去选购','collection:consumables','DAILY SUPPLIES'],
 ['五金采购节','工具耗材专场','进入会场','jump:sale','鼎翔五金 · 限时企划'],
 ['百威狮工具','钳具与扳手','查看品牌','collection:tools','HAND TOOLS'],
 ['切割耗材','千里马切割片','查看规格','product:2','ABRASIVES'],
 ['周转筐上新','仓储收纳 · 多规格','按需选购','category:8','STORAGE',8],
 ['手动工具精选','钳具 · 扳手 · 螺丝批','查看分类','category:1','HAND TOOLS',10],
 ['组合更实惠','钢丝钳 + 活动扳手','去选购','bundle:combo','采购节 · 组合促销',1],
 ['买 5 件赠手套','千里马切割片','查看活动','gift','采购节 · 单品买赠',2]
];
const groups={consumables:['常用耗材',[2,5,6,4,14]],tools:['百威狮工具',[1,10]],hot:['热销清单',hot],fresh:['新品上架',fresh],picks:['为你推荐',picks],sale:['限时特价',sale],bought:['买过的商品',bought]};
const bundles={combo:{name:'手动工具组合',items:[1,10],off:5},pack:{name:'装配工具套餐',items:[15,12,7],off:12}};
const services=[['Building2','企业简介','jump:text'],['Headphones','联系我们','info:contact'],['CreditCard','货款支付','info:pay'],['Gift','积分兑换','info:points'],['Truck','配送路线','info:route']];
const offers=[['Zap','限时特价','jump:sale'],['Boxes','组合促销','jump:combo'],['PackageOpen','新品上市','jump:fresh'],['Coins','积分兑换','info:points'],['Gift','活动好礼','popup']];
let mode=-1,current=0,login=false,follow=false,shown=false;
let cart={},deadline=Date.now()+((8*60+12)*60+19)*1000;
const money=v=>'¥'+Number(v.toFixed(2));
const pic=(i,cls='')=>'<span aria-hidden="true" class="photo '+cls+'" style="background-position:'+(i%4)*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>';
const title=(t,act='',cta='查看更多',ico='')=>'<div class="heading"><h2>'+(ico?icon(ico,19):'')+t+'</h2>'+(act?btn(act,cta+arrow,'more'):'')+'</div>';
const block=(key,body,cls='')=>'<section data-key="'+key+'" class="'+key+' '+cls+'">'+body+'</section>';
function hero(t){
 return block('hero','<div class="slides">'+arr([[0,3,4],[1,5,6],[2,7,8]][t],(id,i)=>{
 const [main,sub,cta,action,over,item]=heroData[id];
 return btn(action,(item?pic(item):'')+'<small>'+over+'</small><strong>'+main+'</strong><span>'+sub+'</span><em>'+cta+arrow+'</em>','slide slide'+id+(i?'':' on'));
 })+'</div><div class="dots">'+arr([0,1,2],n=>btn('slide:'+n,'',n?'':'on','第'+(n+1)+'张'))+'</div>');
}
function shortcuts(key,list){
 return block(key,arr(list,([ico,label,to])=>btn(to,'<i>'+icon(ico,21)+'</i>'+label)),'shortcuts');
}
function categoryGrid(){
 return block('nav',arr([0,1,2,3,4,5,6,7,8],i=>btn('category:'+i,pic(i)+goods[i].cat))+btn('categories','<span>'+icon('LayoutGrid',29)+'</span>全部分类'),'catgrid');
}
function windows(t){
 const windows=[['百威狮工具','钳具 · 扳手','collection:tools','tools'],['切割耗材','切割片精选','category:2','discs'],['周转收纳','多规格可选','category:8','crates']];
 return block('windows',title(['品牌与品类','按需选购','精选专区'][t],'categories','全部分类')+'<div class="showcase">'+arr(windows,([name,desc,to,style])=>btn(to,'<b>'+name+'</b><small>'+desc+'</small>',style))+'</div>');
}
function product(i,style=''){
 const g=goods[i];
 return '<article class="item '+style+'">'+btn('product:'+i,pic(i)+'<span class="desc"><b>'+g.name+'</b><small>'+g.spec+'</small><strong data-price="'+i+'"></strong></span>','itembody')+btn('add:'+i,icon('Plus',16),'add','加入购物车 '+g.name)+'</article>';
}
function listing(key,t){
 let [name,ids]=groups[key];
 let style=key==='hot'?['two','rows','two'][t]:key==='fresh'?'rail':'three';
 if(key==='hot'&&t!==1)name='热销推荐';
 if(key==='hot')ids=t===0?[9,0,2,1]:t===1?hot.slice(0,4):[2,7,0,9];
 const railNav=style==='rail'?'<div class="railnav">'+btn('rail:-1',icon('ChevronLeft',16),'','上一组新品')+btn('rail:1',icon('ChevronRight',16),'','下一组新品')+'</div>':'';
 return block(key,title(name,'collection:'+key)+railNav+'<div class="products '+style+'">'+arr(ids,i=>product(i))+'</div>','list');
}
function special(){
 return block('sale','<div class="salehead"><h2>'+icon('Zap',19)+'限时特价</h2><span>距结束</span><time></time></div><div class="products three">'+arr(sale,i=>product(i))+'</div>','deal');
}
function bundle(key){
 const b=bundles[key];
 return block(key,title(parts[key][0],'bundle:'+key,'查看详情')+btn('bundle:'+key,'<span class="sum">'+arr(b.items,(i,n)=>(n?icon('Plus',13):'')+pic(i))+'</span><span class="bundletext"><b>'+b.name+'</b><small>'+b.items.length+' 件套 · 立省 '+b.off+' 元</small></span>'+arrow,'bundlebox'),'deal');
}
function bulk(){
 return block('bulk',title('阶梯价','bulk','查看梯度')+btn('bulk',pic(8)+'<span><b>塑料周转筐</b><small>60 × 40 × 30 cm</small><span class="steps">'+arr(['1 个起','10 个起','50 个起'],(s,i)=>'<span>'+s+'<strong data-tier="'+i+'"></strong></span>')+'</span></span>','tiercard'),'deal');
}
function gift(){
 return block('gift',btn('gift','<span><small>'+icon('Gift',15)+' 切割片买赠</small><b>买 5 件赠手套</b><em>查看赠品'+arrow+'</em></span>'+pic(2)+pic(6,'bonus'),'giftbox'),'deal');
}
function live(){
 return block('live',btn('live','<span class="liveart">'+icon('Radio',23)+'</span><span><small>直播预告 · 演示</small><b>五金选品直播间</b></span><em data-follow></em>','livebox'));
}
function film(){
 return block('film',title('走进鼎翔')+'<div class="movie">'+btn('play',icon('CirclePlay',49)+'<span>五金选品图册 · 样片</span><b>00:12</b>','poster')+'</div>');
}
function renderBlock(key,t){
 switch(key){
 case 'hero':return hero(t);
 case 'services':return shortcuts(key,services);
 case 'offers':return shortcuts(key,offers);
 case 'nav':return categoryGrid();
 case 'news':return block(key,btn('news',icon('Megaphone',16)+'<b>公告</b><span>'+notices[0]+'</span>'+arrow,'notice'));
 case 'windows':return windows(t);
 case 'hot':case 'fresh':case 'picks':return listing(key,t);
 case 'sale':return special();
 case 'gift':return gift();
 case 'combo':case 'pack':return bundle(key);
 case 'bulk':return bulk();
 case 'film':return film();
 case 'live':return live();
 case 'text':return block(key,title('关于鼎翔')+'<p>广西鼎翔贸易有限公司经营电动工具、手动工具、切割耗材和仓储周转用品。需要补货时，可按商品名称、编码或条码查找，也可在「买过」里重新选购。</p>'+btn('info:points','积分规则'+arrow,'textlink')+btn('info:route','配送路线'+arrow,'textlink'));
 case 'address':return block(key,btn('info:route',icon('MapPin',23)+'<span><b>鼎翔五金 · 仓库地址</b><small>'+address+'</small></span>'+arrow,'location'));
 }
}

const app=$('main');
function shell(t){
 const tabbar=arr(['首页','买过','新品','热卖','推荐'],(v,n)=>btn(['jump:top','collection:bought','jump:fresh','jump:hot','jump:picks'][n],v,n?'':'active'));
 const footer=arr([['House','商城','jump:top'],['LayoutGrid','分类','categories'],['ClipboardList','快速下单','quick'],['ShoppingCart','购物车','cart'],['UserRound','我的','profile']],([ic,text,to],n)=>btn(to,icon(ic,22)+text+(n===3?'<sup hidden></sup>':''),n?'':'active'));
 return '<div class="column theme'+t+'" data-id="'+t+'">'+
 '<div class="caption"><i></i><strong>'+themes[t]+'</strong><span>'+focus[t]+'</span>'+btn('solo',icon('Maximize2',16),'zoom','单独查看'+themes[t])+'</div>'+
 '<div class="phone">'+
 '<div class="apphead"><div class="mast">鼎翔五金供应链'+btn('menu',icon('MoreHorizontal',19)+'<i></i>'+icon('CircleDot',16),'capsule','更多服务')+'</div>'+
 '<div class="searchrow" data-key="search">'+btn('scan',icon('ScanLine',22),'scan','输入条码')+btn('search',icon('Search',16)+'搜索商品名称 / 编码 / 条码','search')+'</div>'+
 '<nav class="tabs">'+tabbar+'</nav></div>'+
 '<div class="feed" tabindex="0" aria-label="'+themes[t]+'首页，可上下滚动">'+arr(order[t],key=>renderBlock(key,t))+
 '<div class="end">鼎翔五金供应链 · 首页预览</div></div>'+
 '<div class="fixedfooter"><div class="loginbar"></div><nav class="foot">'+footer+'</nav></div>'+
 btn('jump:top',icon('ArrowUp',19),'top','回到顶部')+
 '<div class="backdrop" hidden><div class="sheet" role="dialog" aria-modal="true" aria-label="查看详情"></div></div>'+
 '<div class="toast" role="status" hidden></div></div></div>';
}
$('.themes').innerHTML=btn('mode:-1',icon('Columns3',15)+'三款对比','compare')+arr(themes,(n,t)=>btn('mode:'+t,'<i></i>'+n,'theme'+t));
$('#parts').innerHTML=icon('ListTree',18)+'<span>组件</span><b>16</b>';
app.innerHTML=arr([0,1,2],shell);
const columns=$$('.column'),mobile=matchMedia('(max-width: 980px)');
const state=columns.map((col,t)=>({col,t,feed:$('.feed',col),overlay:$('.backdrop',col),sheet:$('.sheet',col),slide:0,slides:$$('.slide',col),dots:$$('.dots button',col),last:performance.now(),notice:0,history:[],timer:0}));
function display(id,pop=false){
 if(mobile.matches&&id===-1)id=current;
 mode=id;if(id!==-1)current=id;
 app.classList.toggle('solo',mode!==-1);
 $$('.themes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mode+1));
 for(const s of state){
  s.col.hidden=id!==-1&&s.t!==id;
  if(s.col.hidden){pause(s);close(s)}
  else {if(s.feed.scrollTop<10)changeSlide(s,0);scrollState(s)}
 }
 if(id===2&&pop&&!shown){shown=true;open(state[2],'popup')}
}
function pause(s){$$('video',s.col).forEach(v=>v.pause())}
function changeSlide(s,n){
 s.last=performance.now();s.slide=(n+3)%3;
 s.slides.forEach((b,i)=>{b.classList.toggle('on',i===s.slide);b.inert=i!==s.slide;s.dots[i].classList.toggle('on',i===s.slide)});
}
function tick(){
 const duration=Math.max(0,Math.floor((deadline-Date.now())/1000));
 const digits=arr([Math.floor(duration/3600),Math.floor(duration/60)%60,duration%60],n=>'<b>'+String(n).padStart(2,'0')+'</b>');
 for(const s of state){
  if(s.col.hidden)continue;
  $('time',s.col).innerHTML=duration?digits:'已结束';
  if(!s.overlay.hidden||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)continue;
  if(s.feed.scrollTop<40&&!s.pointer&&performance.now()-s.last>8500)changeSlide(s,s.slide+1);
  if(!s.newsTime||Date.now()-s.newsTime>6000){
   $('.notice span',s.col).textContent=notices[s.notice];s.notice=(s.notice+1)%notices.length;s.newsTime=Date.now();
  }
 }
}
function unitPrice(i,qty=1){
 if(i===8)return qty>=50?26:qty>=10?29:32;
 if(sale.includes(i)&&Date.now()<deadline)return [360,19,10][sale.indexOf(i)];
 return goods[i].price;
}
function count(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function price(i){return login?money(unitPrice(i))+' / '+goods[i].unit:'登录看价'}
function refresh(){
 $$('.loginbar').forEach(el=>el.innerHTML=login?'演示账号 · 价格仅供预览'+btn('profile','我的'):'登录查看专属价格及下单订货'+btn('login','登录'));
 $$('[data-price]').forEach(el=>el.textContent=price(+el.dataset.price));
 $$('[data-tier]').forEach(el=>el.textContent=login?money([32,29,26][+el.dataset.tier]):'登录看价');
 $$('[data-follow]').forEach(el=>el.textContent=follow?'已预约':'预约直播');
 $$('sup').forEach(el=>{el.hidden=!count();el.textContent=Math.min(99,count())+(count()>99?'+':'')});
}
function jump(s,key){
 close(s);
 if(key==='search'){open(s,'search');return}
 const target=key==='top'?null:$('[data-key="'+key+'"]',s.feed);
 if(key==='top'||key==='hero')changeSlide(s,0);
 s.feed.scrollTo({top:target?target.offsetTop-9:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function scrollState(s){
 const pos=s.feed.scrollTop;
 $('.top',s.col).hidden=pos<360;
 const keys=['top','','fresh','hot','picks'];
 const key=['hot','fresh','picks'].find(k=>{const el=$('[data-key="'+k+'"]',s.feed);return pos+36>=el.offsetTop&&pos+36<el.offsetTop+el.offsetHeight});
 $$('.tabs button',s.col).forEach((b,i)=>b.classList.toggle('active',keys[i]===(key||'top')));
 const vid=$('.movie video',s.col);
 if(vid){const box=vid.getBoundingClientRect(),feed=s.feed.getBoundingClientRect();if(box.bottom<=feed.top||box.top>=feed.bottom)vid.pause()}
}
function toast(s,message){
 const el=$('.toast',s.col);el.textContent=message;el.hidden=false;
 clearTimeout(s.timer);s.timer=setTimeout(()=>el.hidden=true,2000);
}
function close(s){
 if(s.overlay.hidden)return;
 s.overlay.hidden=true;s.history=[];s.sheet.innerHTML='';
 for(const e of $$('.feed,.apphead,.fixedfooter,.top',s.col))e.inert=false;
 if(s.origin?.isConnected)s.origin.focus({preventScroll:true});
}
function modal(s,titleText,body,foot='',cls=''){
 $('.toast',s.col).hidden=true;
 if(s.overlay.hidden)s.origin=document.activeElement;
 s.overlay.hidden=false;
 for(const e of $$('.feed,.apphead,.fixedfooter,.top',s.col))e.inert=true;
 s.sheet.className='sheet '+cls;
 s.sheet.setAttribute('aria-label',titleText);
 s.sheet.innerHTML='<div class="sheethead">'+(s.history.length>1?btn('back',icon('ChevronLeft'),'back','返回'):'')+'<b>'+titleText+'</b>'+btn('close',icon('X',20),'close','关闭')+'</div><div class="sheetbody">'+body+'</div>'+(foot?'<div class="sheetfoot">'+foot+'</div>':'');
 refresh();
 const focus=$('input',s.sheet)||$('.close',s.sheet);focus.focus({preventScroll:true});
}
function options(entries){return '<div class="options">'+arr(entries,([i,n,a])=>btn(a,icon(i,19)+n+arrow))+'</div>'}
function list(ids){return ids.length?'<div class="products rows">'+arr(ids,i=>product(i))+'</div>':'<div class="empty">'+icon('SearchX',32)+'未找到商品，试试「电钻」或「手套」</div>'}
function searchResults(s,q){
 const key=q.trim().toLowerCase().replaceAll(' ','');
 let ids=all.filter(i=>[goods[i].name,goods[i].cat,goods[i].code,goods[i].spec,'690000000'+(1001+i)].join('').toLowerCase().replaceAll(' ','').includes(key));
 $('.results',s.sheet).innerHTML=list(ids);refresh();
}
function partMenu(s){
 const keys=Object.keys(parts);
 const items=keys.map((key,i)=>btn(key==='popup'?'popup':'jump:'+(key==='goods'?'hot':key),icon(parts[key][1],17)+parts[key][0],'','查看'+parts[key][0]));
 return '<p class="hint">'+themes[s.t]+' · 点击组件可直接预览</p><h3>基础组件 · 10</h3><div class="partgrid">'+items.slice(0,10).join('')+'</div><h3>营销组件 · 6</h3><div class="partgrid">'+items.slice(10).join('')+'</div>';
}
const info={
 route:['配送路线','仓库地址','配送范围及到货时间请与业务员确认。'],
 contact:['联系我们','广西鼎翔贸易有限公司','请联系您的专属业务员，咨询商品规格、库存或配送安排。'],
 pay:['货款支付','货款与对账','登录后可查看专属价格。当前为首页演示，未接入支付服务。'],
 points:['积分兑换','积分规则','按实付金额每 1 元积 1 分，特价商品不积分。100 积分可抵 1 元，单笔抵扣不超过实付金额的 5%。积分有效期 12 个月。','积分还可兑换工具、耗材等商品，具体以商城上架为准。']
};
function amountRow(key,qty){
 return '<span class="counter">'+btn('minus:'+key,icon('Minus',14),'','减少数量')+'<b>'+qty+'</b>'+btn('plus:'+key,icon('Plus',14),'','增加数量')+'</span>';
}
function line(key){
 const b=bundles[key];const i=b?b.items[0]:+key,qty=cart[key];
 const cost=b?b.items.reduce((a,n)=>a+unitPrice(n),0)-b.off:unitPrice(i,qty);
 return {name:b?b.name:goods[i].name,qty,cost,total:qty*cost,i,bonus:i===2&&qty>=5?'赠棉纱手套 × '+Math.floor(qty/5):''};
}
function showCart(s){
 let total=0;
 const rows=arr(Object.keys(cart),key=>{
 const p=line(key);total+=p.total;
 return '<div class="cartrow">'+pic(p.i)+'<span><b>'+p.name+'</b><small>'+(login?money(p.cost)+' / '+(bundles[key]?'套':goods[p.i].unit):'登录看价')+'</small>'+(p.bonus?'<small>'+p.bonus+'</small>':'')+'</span>'+amountRow(key,p.qty)+'</div>';
 });
 modal(s,'购物车 · '+count(),rows||'<div class="empty">'+icon('ShoppingCart',36)+'购物车还是空的</div>',rows?'<b>'+(login?'合计 '+money(total):'共 '+count()+' 件')+'</b>'+btn(login?'summary':'login',login?'核对清单':'登录看价','primary'):btn('quick','去选购','primary'));
}

function open(s,action,replace=false){
 if(!replace&&s.history.at(-1)!==action)s.history.push(action);
 const [kind,key]=action.split(':'),i=Number(key);
 const show=(...args)=>modal(s,...args);
 const cta=(action,label)=>btn(action,label,'primary');
 const intro='<p class="hint">当前为本地演示，商品、价格和活动仅作样式预览。</p>';
 const location='<div class="addressbox">'+icon('MapPin',20)+'<span>'+address+'</span>'+btn('copy',icon('Copy',17),'','复制地址')+'</div>';
 switch(kind){
 case 'parts':show('首页组件',partMenu(s));break;
 case 'menu':show('商城服务',options([['ListTree','首页组件','parts'],['Gift','开屏活动','popup'],...services]));break;
 case 'news':show('商城公告',options(notices.map((n,i)=>['Megaphone',n,['info:route','collection:bought','info:points'][i]])));break;
 case 'info':{
 const [title,heading,...paras]=info[key];show(title,'<h3>'+heading+'</h3>'+arr(paras,p=>'<p>'+p+'</p>')+(['route','contact'].includes(key)?location:''),key==='points'?cta('collection:picks','看看推荐商品'):key==='pay'?cta(login?'profile':'login',login?'我的账户':'登录查看'):'');break}
 case 'popup':show('采购节 · 开屏活动','<div class="popart"><small>鼎翔五金</small><h2>五金采购节</h2><p>特价 · 买赠 · 优惠套餐</p></div>',cta('jump:sale','进入活动专区'),'popup');break;
 case 'search':case 'scan':{
 const scan=kind==='scan';
 show(scan?'条码查找':'搜索商品','<label class="searchinput">'+icon('Search',17)+'<input type="search" placeholder="'+(scan?'输入商品条码':'输入名称、商品编码或条码')+'" aria-label="搜索商品"></label><div class="chips">'+arr(scan?['6900000001003','6900000001001']:['切割片','电钻','周转筐','DX1007'],q=>btn('query:'+q,q))+'</div><div class="results">'+list(all)+'</div>');break}
 case 'categories':show('全部分类',categoryGrid());break;
 case 'category':show(goods[i].cat,list(all.filter(n=>goods[n].cat===goods[i].cat)));break;
 case 'collection':show(groups[key][0],(key==='bought'?'<p class="hint">以下为示例采购记录</p>':'')+list(groups[key][1]));break;
 case 'quick':show('快速下单',btn('search',icon('Search',16)+'按名称或编码找商品','search')+list(all),cta('cart','查看购物车'));break;
 case 'product':{
 const g=goods[i];show('商品详情','<div class="detail">'+pic(i)+'<h3>'+g.name+'</h3><p>'+g.spec+' · '+g.code+'</p><strong data-price="'+i+'"></strong></div>'+
 (i===8?btn('bulk','查看阶梯价'+arrow,'textlink'):i===2?btn('gift','单品买赠'+arrow,'textlink'):''),
 btn(login?'cart':'login',login?'购物车':'登录看价','alt')+cta('add:'+i,'加入购物车'));break}
 case 'login':show('登录看价','<div class="account">'+icon('UserRound',27)+'<h3>鼎翔五金供应链</h3></div>'+intro+'<p>体验登录后可查看示例采购价，无需提供手机号或密码。</p>',cta('enter','体验登录'));break;
 case 'profile':show('我的','<div class="account">'+icon('UserRound',26)+'<h3>'+(login?'演示采购账号':'欢迎来到鼎翔五金')+'</h3></div>'+options([['RotateCcw','买过的商品','collection:bought'],services[3],services[1],services[4],['Radio',follow?'已预约直播（演示）':'直播预告','live']]),cta(login?'logout':'login',login?'退出演示账号':'登录查看专属价格'));break;
 case 'cart':showCart(s);break;
 case 'summary':show('核对清单',intro+arr(Object.keys(cart),k=>{const p=line(k);return '<p>'+p.name+' × '+p.qty+'　'+money(p.total)+'</p>'})+'<p>仅供预览，不会提交订单或扣款。</p>',cta('close','返回首页'));break;
 case 'bundle':{
 const b=bundles[key],total=b.items.reduce((a,n)=>a+unitPrice(n),0)-b.off;
 show(b.name,'<p>以下商品各 1 件，整套立省 '+b.off+' 元。</p>'+list(b.items),btn(login?'cart':'login',login?'整套 '+money(total):'登录看价','alt')+cta('add:'+key,'整套加入购物车'));break}
 case 'bulk':show('阶梯价',bulk()+'<p>示例按同款周转筐的采购数量计价，购物车会自动匹配对应单价。</p>',btn(login?'cart':'login',login?'购物车':'登录看价','alt')+cta('add:8:10','加入 10 个'));break;
 case 'gift':show('单品买赠','<div class="giftinfo">'+pic(2)+icon('Plus')+pic(6)+'</div><h3>买切割片赠手套</h3><p>每买 5 件千里马切割片，赠白棉纱手套 1 包。赠品随采购数量自动计算。</p>',cta('add:2:5','加入 5 件及赠品'));break;
 case 'live':show('五金选品直播间','<div class="livecover">'+icon('Radio',36)+'<b>直播预告</b></div><h3>工具耗材选品专场</h3><p>演示预约仅在本页生效，不会发送提醒。</p>',btn('watch','查看样片','alt')+cta('follow',follow?'取消预约':'预约直播'));break;
 }
}
function play(s){
 const holder=$('.movie',s.col);
 let video=$('video',holder);
 if(!video){
 video=document.createElement('video');video.controls=true;video.playsInline=true;video.muted=true;video.setAttribute('aria-label','鼎翔五金选品演示样片');video.src=clip;
 video.addEventListener('play',()=>state.filter(a=>a!==s).forEach(pause));holder.replaceChildren(video);
 }
 video.play().catch(()=>toast(s,'请点击视频播放键'));
}
function back(s){
 s.history.pop();if(!s.history.length){close(s);return}
 const prev=s.history.at(-1);open(s,prev,true);
 if(s.lastSearch&&['search','scan'].includes(prev)){$('input',s.sheet).value=s.lastSearch;searchResults(s,s.lastSearch)}
}
async function handle(s,action){
 const [kind,key,arg]=action.split(':'),n=Number(key);
 switch(kind){
 case 'solo':display(s.t,true);break;
 case 'jump':jump(s,key);break;
 case 'slide':changeSlide(s,n);break;
 case 'rail':{
 const rail=$('.rail',s.feed);rail.scrollBy({left:n*rail.clientWidth*.68,behavior:'smooth'});break}
 case 'back':back(s);break;
 case 'close':close(s);break;
 case 'search':case 'scan':s.lastSearch='';open(s,action);break;
 case 'query':$('input',s.sheet).value=key;s.lastSearch=key;searchResults(s,key);break;
 case 'enter':login=true;refresh();back(s);toast(s,'已登录演示账号');break;
 case 'logout':login=false;refresh();close(s);toast(s,'已退出演示账号');break;
 case 'add':cart[key]=(cart[key]||0)+Number(arg||1);refresh();toast(s,'已加入购物车 · 共 '+count()+' 件');break;
 case 'plus':case 'minus':{
 const top=$('.sheetbody',s.sheet).scrollTop;
 cart[key]+=(kind==='plus'?1:-1);if(cart[key]<=0)delete cart[key];refresh();showCart(s);$('.sheetbody',s.sheet).scrollTop=top;break}
 case 'play':play(s);break;
 case 'watch':jump(s,'film');play(s);break;
 case 'follow':follow=!follow;refresh();close(s);toast(s,follow?'已预约 · 仅本页演示':'已取消预约');break;
 case 'copy':try{await navigator.clipboard.writeText(address);toast(s,'已复制仓库地址')}catch{const range=document.createRange();range.selectNodeContents($('.addressbox span',s.sheet));getSelection().removeAllRanges();getSelection().addRange(range);toast(s,'地址已选中，可手动复制')}break;
 default:open(s,action);
 }
}
for(const s of state){
 scrollState(s);s.feed.addEventListener('scroll',()=>scrollState(s),{passive:true});
 for(const name of ['touchstart','wheel','focusin'])s.feed.addEventListener(name,()=>{if(!s.col.hidden)current=s.t},{passive:true});
 new ResizeObserver(()=>{if(!s.col.hidden)scrollState(s)}).observe(s.feed);
 s.col.addEventListener('click',e=>{
 current=s.t;
 if(e.target===s.overlay){close(s);return}
 if(!login&&e.target.closest('.item [data-price]')){open(s,'login');return}
 const b=e.target.closest('[data-do]');if(!b)return;
 if(b.classList.contains('slide')&&performance.now()<s.ignore)return;
 handle(s,b.dataset.do);
 });
 s.col.addEventListener('input',e=>{if(e.target.matches('input')){s.lastSearch=e.target.value;searchResults(s,e.target.value)}});
 const banner=$('.hero',s.col);
 banner.addEventListener('pointerdown',e=>{s.pointer={x:e.clientX,y:e.clientY};e.target.setPointerCapture(e.pointerId)});
 banner.addEventListener('pointerup',e=>{
 if(!s.pointer)return;
 const dx=e.clientX-s.pointer.x,dy=e.clientY-s.pointer.y;
 if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)){s.ignore=performance.now()+350;changeSlide(s,s.slide+(dx<0?1:-1))}
 s.pointer=null;
 });
 banner.addEventListener('pointercancel',()=>s.pointer=null);
}
$('.themes').onclick=e=>{let b=e.target.closest('button');if(b){for(const s of state)close(s);display(Number(b.dataset.do.split(':')[1]),true);tick()}};
$('#parts').onclick=()=>{const s=state[current];if(!s.overlay.hidden&&s.history.at(-1)==='parts')close(s);else open(s,'parts')};
document.addEventListener('keydown',e=>{
 const s=state.find(z=>z.col.contains(document.activeElement))||state[current];
 if(e.key==='Escape'){if(!s.overlay.hidden)close(s);else if(!mobile.matches)display(-1)}
 if(e.key==='Tab'&&!s.overlay.hidden){
 const items=$$('button,input',s.sheet);
 if(e.shiftKey&&e.target===items[0]){e.preventDefault();items.at(-1).focus()}
 else if(!e.shiftKey&&e.target===items.at(-1)){e.preventDefault();items[0].focus()}
 }
});
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.target.closest('.feed,.sheetbody'))return;
 const s=state.find(z=>z.col.contains(e.target))||state[current];
 if(!s.col.hidden&&s.overlay.hidden)s.feed.scrollTop+=e.deltaY;
},{passive:true});
mobile.addEventListener('change',()=>display(mobile.matches?current:-1));
const styleId=new URLSearchParams(location.search).get('style');
display(['blue','white','orange'].indexOf(styleId),styleId==='orange');
refresh();tick();setInterval(tick,1000);

