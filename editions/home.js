'use strict';
const one=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>[...r.querySelectorAll(q)];
const map=(set,fn)=>set.map(fn).join('');
const ic=(name,size=18)=>'<svg aria-hidden="true" class="ic" width="'+size+'" height="'+size+'"><use href="#i'+name+'"/></svg>';
const right=ic('ChevronRight',14),arrow=ic('ArrowRight',16),diag=ic('ArrowUpRight',15);
const button=(to,body,cls='',aria='')=>'<button type="button" data-to="'+to+'" class="'+cls+'"'+(aria?' aria-label="'+aria+'"':'')+'>'+body+'</button>';
const sec=(key,body,cls='')=>'<section data-section="'+key+'" class="'+cls+'">'+body+'</section>';
const heading=(title,desc='',more='',label='查看更多')=>'<div class="heading"><div><h2>'+title+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+(more?button(more,label+right,'more'):'')+'</div>';
const cta=(to,text)=>button(to,text+arrow,'cta');
const sheetDims={covers:[1,3],trades:[3,2],features:[3,2],stories:[1,4],stock:[4,4],catalog:[4,4],icons:[4,3]};
function art(sheet,id,cls=''){
 const [cols,rows]=sheetDims[sheet],x=(id%cols)*100/Math.max(1,cols-1),y=Math.floor(id/cols)*100/Math.max(1,rows-1);
 return '<i class="art '+sheet+' '+cls+'" aria-hidden="true" style="background-size:'+cols*100+'% '+rows*100+'%;background-position:'+x+'% '+y+'%"></i>';
}
const image=(sheet,id,cls='')=>'<i class="frame '+cls+'">'+art(sheet,id)+'</i>';
const productImg=(id,cls='')=>{
 const slot=({32:2,33:8})[id]??id;
 return art(slot>15?'stock':'catalog',slot%16,'merch '+cls);
};
const data=[
 ['南威锂电钻','20V · 双电款'],['百威狮钢丝钳','8 英寸'],['千里马切割片','107 × 1.2 mm'],['铜芯电线','红蓝双色 · 2.5 mm²'],
 ['碳钢焊条','3.2 mm · 5 kg'],['六角螺栓','M8 × 30 mm'],['棉纱手套','加厚款 · 12 双'],['自锁钢卷尺','5 m × 25 mm'],
 ['塑料周转筐','60 × 40 × 30 cm'],['南威角磨机','100 mm'],['活动扳手','10 英寸'],['工地安全帽','可调节帽围'],
 ['螺丝批套装','一字 / 十字 · 4 支'],['蓝色周转筐','59 × 47 × 37 cm'],['镀锌铁丝','1.2 mm · 整卷'],['金属工具箱','双层 · 16 英寸'],
 ['锂电手电钻','20V · 便携款'],['羊角锤','防滑手柄'],['套筒扳手组','便携套装'],['斜口钳','双色手柄'],
 ['帆布工具包','加厚多袋款'],['铝合金水平尺','双向水准泡'],['防护眼镜','透明镜片'],['电工胶带','黑色 / 绿色'],
 ['麻花钻头组','5 支装'],['十字自攻钉','镀锌款'],['充电式电钻','双速款'],['牛皮手套','耐磨款'],
 ['移动电缆盘','手提式'],['内六角扳手','多规格套装'],['橡胶锤','防滑手柄'],['货物捆绑带','带金属扣'],
 ['金钻切割片','107 × 1.2 mm'],['A-03 周转筐','49 × 38 × 30 cm']
];
const categories=[
 ['电动工具',0,[0,9,16,26,24]],['手动工具',10,[1,10,12,17,18,19,29,30]],['切割磨具',2,[2,32,9,24]],['电线电缆',3,[3,23,28]],
 ['焊接材料',4,[4,14,27]],['紧固配件',5,[5,25,29]],['劳保防护',11,[6,11,22,27]],['仓储周转',8,[8,13,33,15,20,31]],
 ['测量工具',7,[7,21]],['配套耗材',23,[2,5,6,23,24,25]]
];
const trades=[
 ['水电安装','线缆 · 胶带 · 钳具',[3,23,1,12]],
 ['焊接打磨','焊条 · 磨机 · 切割片',[4,9,2,27]],
 ['木工装配','电钻 · 卷尺 · 螺钉',[26,7,25,17]],
 ['设备检修','套筒 · 扳手 · 工具箱',[18,10,29,15]],
 ['工地劳保','安全帽 · 手套 · 护目镜',[11,6,22,27]],
 ['仓库周转','周转筐 · 捆绑带',[8,13,31,20]]
];
const lists={
 select:['鼎翔严选',[0,1,9,12,7,15,10,18,24]],
 essentials:['日常耗材',[2,4,5,6,23,25,14]],
 new:['本周上新',[20,13,18,21,28,24,31,26,19]],
 volume:['批量采购',[8,13,33,2,5,6,4,25,23]],
 often:['常购清单',[2,6,1,23,7,12,3,25]],
 promo:['特价专区',[2,9,1,7]],
 past:['历史采购 · 示例',[8,32,1,11,21]],
 cut:['切割与打磨',[9,2,22,32]],
 pack:['组合选购',[20,10,12,19,7,29]],
 maker:['机修工具',[18,29,10,15,12]],
 power:['电动工具特辑',[16,0,9,26,24]],
 safe:['劳保精选',[22,11,27,6]],
 gift:['满赠专区',[2,6,15,20]],
};
const brands=[['南威','NANWEI',[0,9]],['百威狮','BERRYLION',[1,10,12]],['千里马','QIANLIMA',[2]],['金钻','JINZUAN',[32]]];
const services=[
 ['采购咨询','Headphones','商品规格、包装数量和批量报价，请联系鼎翔业务员。'],
 ['售后服务','ShieldCheck','如需售后，请备好订单编号、商品名称和相关照片，方便业务员核对。'],
 ['配送路线','Truck','仓库位于江南区上津路江南物流园。配送路线与到货时间请与业务员确认。'],
 ['积分兑换','Gift','按实付金额每 1 元积 1 分，特价商品不积分。积分可兑换工具和耗材，具体以商城上架为准。'],
 ['关于鼎翔','Building2','广西鼎翔贸易有限公司经营电动工具、手动工具、切割耗材、劳保用品和仓储周转用品。'],
 ['货款支付','CreditCard','货款与对账请联系专属业务员。当前为首页样式预览。']
];
const themeNames=['信赖蓝','松柏绿','工程黄'], subtitles=['品牌服务','工地配货','工具画报'];
function product(i,tag='',extra=''){
 const [name,spec]=data[i];
 return button('item:'+i,'<span class="prodImg">'+productImg(i)+(tag?'<em>'+tag+'</em>':'')+'</span><span class="prodInfo"><b>'+name+'</b><small>'+spec+'</small><span class="see">登录看价</span></span>'+extra,'product');
}
function shop(ids,layout='',tag=''){
 return '<div class="shop '+layout+'">'+map(ids,(id,n)=>product(id,Array.isArray(tag)?tag[n]:tag))+'</div>';
}
function categoryNav(ids){
 return '<div class="catnav">'+map(ids,i=>button('cat:'+i,'<span>'+productImg(categories[i][1])+'</span>'+categories[i][0]))+'</div>';
}
function brandRow(){
 return '<div class="brandrow">'+map(brands,([name,word],i)=>button('brand:'+i,'<strong>'+name+'</strong><small>'+word+'</small>','logo'+i))+'</div>';
}
function tradeTiles(ids,style=''){
 return '<div class="tradeTiles '+style+'">'+map(ids,i=>button('trade:'+i,image('trades',i)+'<span><b>'+trades[i][0]+'</b><small>'+trades[i][1]+'</small></span>','tradeTile'))+'</div>';
}
function banner(id,main,sub,action){
 return button(action,image('stories',id)+'<span><b>'+main+'</b><small>'+sub+'</small></span><em>'+diag+'</em>','story story'+id);
}
function miniServices(ids){
 return '<div class="miniService">'+map(ids,i=>button('service:'+i,ic(services[i][1],21)+'<b>'+services[i][0]+'</b>'))+'</div>';
}
const address=()=>button('service:2',ic('MapPin',15)+'江南区上津路江南物流园'+right,'address');
const search=()=>button('search',ic('Search',17)+'<span>搜索商品名称 / 编码 / 条码</span>'+ic('ScanLine',19),'search');
function hero(t){
 const covers=[
 ['五金一站配齐','工具 · 耗材 · 仓储周转','按需选购','goto:category'],
 ['工地配货站','按工种找齐工具和耗材','查看清单','goto:match'],
 ['电动工具','锂电系列选购特辑','浏览本期','goto:power']
 ];
 const [name,sub,label,to]=covers[t];
 const extra=['<small>DX　DINGXIANG</small>','<small>鼎翔五金 · 配货清单</small>','<small>DX SELECT <i></i> VOL. 01</small>'][t];
 const first=button(to,image('covers',t)+'<span>'+extra+'<strong>'+name+'</strong><b>'+sub+'</b><em>'+label+arrow+'</em></span>','slide first isOn');
 const other=[
 [[0,'走进鼎翔','了解仓储与配送服务','service:4'],[3,'机修工具精选','查看套筒与扳手','list:maker']],
 [[1,'常购清单','常用五金，集中补货','list:often'],[0,'仓储周转','按尺寸选购周转筐','goto:storage']],
 [[2,'切割与打磨','常用磨具与耗材','goto:cut'],[3,'机修工具','成套工具搭配','goto:repair']]
 ][t];
 return '<div class="hero">'+first+map(other,([id,title,sub,go])=>button(go,image('stories',id)+'<span><strong>'+title+'</strong><b>'+sub+'</b><em>去看看'+arrow+'</em></span>','slide other'))+'<nav class="dots">'+map([0,1,2],n=>button('slide:'+n,'',n?'':'isOn','主视觉第'+(n+1)+'张'))+'</nav></div>';
}
function photoIcons(entries,offset=0){
 return '<div class="quick">'+map(entries,([name,to],i)=>button(to,art('icons',offset+i)+name))+'</div>';
}
function benefitCards(){
 return '<div class="benefits">'+map([
 ['新品上市','查看新品',20,'list:new'],['限时特价','精选切割耗材',2,'list:promo'],['满赠专区','查看活动',15,'list:gift']
 ],([n,d,i,a])=>button(a,'<span><b>'+n+'</b><small>'+d+right+'</small></span>'+productImg(i)))+'</div>';
}
function blue(){
 return sec('lead',hero(0),'blueHero')+
 sec('trust',heading('鼎翔服务')+banner(0,'走进鼎翔','广西鼎翔贸易有限公司','service:4')+
 photoIcons(services.slice(0,4).map(([name],i)=>[name,'service:'+i])),'trust')+
 sec('quick',heading('快速配货')+'<div class="blueLinks">'+map([['Boxes','按工种配','goto:trades'],['ClipboardList','常购清单','list:often'],['ShoppingBasket','批量采购','list:volume'],['PackageOpen','新品上架','goto:new']],([ico,n,to])=>button(to,'<i>'+ic(ico,22)+'</i>'+n))+'</div>')+
 sec('category',heading('品类导航','','cats','全部品类')+categoryNav([0,1,2,3,4,5,6,7]))+
 sec('trades',heading('按工种配货','选好工种，查看常用工具和材料')+tradeTiles([0,1,2,3,4,5]))+
 sec('brands',heading('合作品牌')+brandRow(),'brandBand')+
 sec('events',heading('活动专区')+benefitCards())+
 sec('quality',heading('鼎翔严选','电动工具与手动工具精选')+shop(lists.select[1].slice(0,6),'','严选')+cta('list:select','查看全部严选商品'),'blueBand')+
 sec('daily',heading('日常耗材','切割、焊接、紧固，一次补齐')+shop([2,4,5,6,23],'focusGrid',['常购'])+cta('list:essentials','查看更多耗材'),'everyday')+
 sec('new',heading('本周上新','工具与周转用品上新')+shop(lists.new[1].slice(0,6),'','新品')+cta('list:new','查看全部新品'),'newBand')+
 sec('kits',heading('班组工具搭配','按作业场景选一套')+photoRail([[3,'随身工具包','list:pack'],[4,'测量放线','cat:8'],[5,'劳保防护','list:safe']]),'kits')+
 sec('service',heading('服务与配送')+miniServices([0,5,2,1])+address(),'blueEnd');
}
function photoRail(items){
 return '<div class="photos">'+map(items,([id,title,to])=>button(to,image('features',id)+'<span>'+title+diag+'</span>'))+'</div>';
}

const workOrder=[0,2,3,1,4,5];
function workList(id){
 const [name,detail,items]=trades[id];
 return '<div class="workpic">'+image('trades',id)+'<div><small>配货清单　/　0'+(1+workOrder.indexOf(id))+'</small><b>'+name+'</b><p>'+detail+'</p></div></div>'+
 '<div class="receipt">'+map(items,(i,k)=>button('item:'+i,'<em>0'+(k+1)+'</em>'+productImg(i)+'<b>'+data[i][0]+'</b><small>'+data[i][1]+'</small>'+right))+'</div>'+cta('trade:'+id,'查看'+name+'清单');
}
function green(){
 const tabs='<div class="chips">'+map(workOrder,(id,j)=>button('job:'+id,['水电','木工','机修','焊接','劳保','仓储'][j],j?'':'picked'))+'</div>';
 return sec('lead',hero(1)+search()+photoIcons([['常购清单','list:often'],['整件采购','goto:batch'],['批量询价','service:0'],['历史采购','list:past']],4),'greenTop')+
 sec('match',heading('按工种配货','','cats','全部品类')+tabs+'<div class="work">'+workList(0)+'</div>','match')+
 sec('category',heading('分类补货','','cats','全部分类')+categoryNav([0,1,2,3,4,5,6,8,7,9]),'greenCats')+
 sec('stock',heading('常购耗材','按常用规格快速选货','list:essentials','更多耗材')+'<div class="gList">'+map([2,6,5,4],(i,n)=>product(i,'','<em class="rank">0'+(n+1)+'</em><i class="gLink">'+right+'</i>'))+'</div>','greenStock')+
 sec('combo',heading('配套一起选')+photoRail([[3,'安装工具','list:pack'],[4,'测量工具','cat:8'],[5,'劳保用品','cat:6']])+packRow([20,10,12],'安装随身三件套','list:pack')+packRow([11,22,27],'工地防护组合','list:safe'),'packSection')+
 sec('batch',heading('整件采购','选好包装规格，再向业务员询价')+'<div class="gBulk">'+map([[6,'按包','12 双装'],[25,'按盒','多规格'],[2,'按件','整件装']],([i,by,unit])=>button('item:'+i,'<em>'+by+'</em>'+productImg(i)+'<b>'+data[i][0]+'</b><small>'+unit+'</small>'))+'</div>'+cta('list:volume','查看批量采购商品'),'batch')+
 sec('storage',heading('周转筐选型','按长 × 宽 × 高对照选购')+button('cat:7',image('trades',5)+'<span>仓储周转用品'+diag+'</span>','warehouse')+
 '<div class="compareBox">'+map([['B-60 凹',8],['80 斤平',13],['A-03 50斤',33]],([n,i])=>button('item:'+i,productImg(i)+'<b>'+n+'</b><small>'+data[i][1]+'</small>'+right))+'</div>','storage')+
 sec('new',heading('工具上新','','list:new','更多新品')+shop([26,21,24,19],'twoBy','新品'),'greenNew')+
 sec('warehouse',banner(1,'采购服务台','商品咨询与配送服务','service:0')+miniServices([0,2,5,1])+address(),'greenEnd');
}
function packRow(ids,name,act){
 return button(act,'<div>'+map(ids,(i,n)=>(n?ic('Plus',12):'')+productImg(i))+'</div><span><b>'+name+'</b><small>查看搭配'+right+'</small></span>','packrow');
}
function chapter(n,title,en){
 return '<div class="chapter"><em>0'+n+'</em><h2>'+title+'</h2><small>'+en+'</small></div>';
}
function yellow(){
 return sec('lead',hero(2)+photoIcons([['电动工具','goto:power'],['手动工具','goto:repair'],['劳保用品','goto:protect'],['工具收纳','goto:storage']],8),'yellowTop')+
 sec('cut',chapter(1,'切割与打磨','CUT & GRIND')+
 banner(2,'角磨机与切割片','查看本期搭配','list:cut')+shop([9,2,22]),'night')+
 sec('power',chapter(2,'电动工具','POWER TOOLS')+
 '<div class="issue">'+button('item:16',image('features',0)+'<em>本期主角</em>','issuePic')+
 '<div><small>钻孔 / 装配</small><h3>锂电手电钻</h3><p>从木工装配到日常检修，按需搭配钻头与紧固件。</p>'+button('list:power','选购系列'+arrow,'under')+'</div></div>'+
 shop([0,24,25]),'power yellowWhite')+
 sec('repair',chapter(3,'手动工具','HAND TOOLS')+banner(3,'机修工具箱','套筒 · 扳手 · 螺丝批','list:maker')+shop([18,1,10,17,12,29],'numbered',['01','02','03','04','05','06'])+cta('cat:1','查看手动工具'),'hands')+
 sec('protect',chapter(4,'工地防护','WORKWEAR')+
 '<div class="protectRow">'+button('list:safe',image('features',5)+'<b>防护用品合集'+diag+'</b>')+'<div>'+map([11,22,27],i=>product(i,'',right))+'</div></div>','yellowWhite')+
 sec('storage',chapter(5,'收纳与周转','STORAGE')+'<div class="storagePair">'+map([[3,'工具收纳','item:20'],[5,'仓库周转','cat:7']],([i,label,to],n)=>button(to,image(n?'trades':'features',i)+'<span>'+label+diag+'</span>'))+'</div>'+shop([15,13,31]),'night')+
 sec('brands',heading('品牌索引')+brandRow(),'yellowWhite')+
 sec('feature',heading('按工种选购','从水电安装到仓储周转')+tradeTiles([0,2,3,1,4,5],'tradeStrip'),'yellowTrades')+
 sec('events',heading('活动精选')+'<div class="eventRow">'+map([['本周上新','NEW IN',19,'list:new'],['特价好物','SPECIAL',7,'list:promo']],([n,en,i,to])=>button(to,'<small>'+en+'</small><b>'+n+diag+'</b>'+productImg(i)))+'</div>','yellowWhite')+
 sec('recommend',heading('常用好物','','list:often','更多推荐')+shop([7,6,30,19,4,28],'clean'),'yellowWhite')+
 sec('service','<div class="endMark"><b>DX</b> 鼎翔五金 <span>服务中心</span></div>'+miniServices([0,1,2,3])+address(),'yellowEnd');
}
const footLinks=[['House','商城','goto:top'],['LayoutGrid','分类','cats'],['ClipboardList','快速下单','list:often'],['ShoppingCart','购物车','basket'],['UserRound','我的','service:0']];
function buildPage(content,t){
 return '<article data-t="'+t+'" class="design d'+t+'">'+
 '<div class="caption"><em>0'+(4+t)+'</em><strong>'+themeNames[t]+'</strong><span>'+subtitles[t]+'</span>'+button('view:'+t,ic('Maximize2',16),'','单独查看'+themeNames[t])+'</div>'+
 '<div class="device"><div class="mast">'+button(t===1?'menu':'search',ic(t===1?'Menu':'Search',20),'finder',t===1?'页面目录':'查找商品')+'鼎翔五金供应链'+button('menu',ic('MoreHorizontal',19)+'<i></i>'+ic('CircleDot',17),'capsule','页面目录')+'</div>'+
 '<div class="feed" tabindex="0" aria-label="'+themeNames[t]+'首页"><div class="flow">'+content+'</div></div>'+
 '<nav class="bottom">'+map(footLinks,([ico,label,to])=>button(to,ic(ico,21)+label))+'</nav>'+
 button('goto:top',ic('ArrowUp',18),'up','回到顶部')+
 '<div class="veil" hidden><div class="drawer" role="dialog" aria-modal="true" aria-label="首页预览"></div></div></div></article>';
}
one('.switch').innerHTML=button('view:-1',ic('Columns3',15)+'三款对比','all')+map(themeNames,(name,t)=>button('view:'+t,'<i></i>'+name,'d'+t));
one('#sync').innerHTML=ic('Rows2',16)+'同步滚动<i></i>';
const main=one('#show');
main.innerHTML=map([blue(),green(),yellow()],buildPage);

const views=all('.design').map((node,t)=>({node,t,feed:one('.feed',node),hero:one('.hero',node),veil:one('.veil',node),drawer:one('.drawer',node),index:0,history:[]}));
let active=0,sideBySide=true,linked=false,leader=null;
const narrow=matchMedia('(max-width:975px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
function show(t){
 views.forEach(d=>closePanel(d));
 if(t===-1&&narrow.matches)t=active;
 sideBySide=t===-1;if(!sideBySide)active=t;
 main.classList.toggle('solo',!sideBySide);one('#sync').classList.toggle('off',!sideBySide);
 views.forEach(d=>{d.node.hidden=!sideBySide&&d.t!==active;if(!d.node.hidden)mark(d)});
 all('.switch button').forEach((b,k)=>b.setAttribute('aria-pressed',k===t+1));
 if(linked&&sideBySide)syncTo(views[active]);
}
function mark(d){one('.up',d.node).hidden=d.feed.scrollTop<=d.feed.clientHeight*.8}
function syncTo(d){
 const f=d.feed,ratio=f.scrollTop/Math.max(1,f.scrollHeight-f.clientHeight);
 for(const v of views)if(v!==d&&!v.node.hidden)v.feed.scrollTop=ratio*(v.feed.scrollHeight-v.feed.clientHeight);
}
function go(d,section){
 closePanel(d);leader=d;
 const y=section==='top'?0:one('[data-section="'+section+'"]',d.node).offsetTop;
 d.feed.scrollTo({top:y,behavior:reduce.matches?'instant':'smooth'});
}
function slide(d,n){
 d.index=(n+3)%3;
 all('.slide',d.hero).forEach((b,k)=>{b.classList.toggle('isOn',k===d.index);b.inert=k!==d.index});
 all('.dots button',d.hero).forEach((b,k)=>b.classList.toggle('isOn',k===d.index));
}
function closePanel(d){
 if(d.veil.hidden)return;
 d.veil.hidden=true;d.history=[];d.drawer.innerHTML='';
 for(const node of all('.mast,.feed,.bottom,.up',d.node))node.inert=false;
 if(d.focus?.isConnected)d.focus.focus({preventScroll:true});
}
function panel(d,title,body){
 if(d.veil.hidden)d.focus=document.activeElement;
 d.veil.hidden=false;d.drawer.setAttribute('aria-label',title);
 for(const node of all('.mast,.feed,.bottom,.up',d.node))node.inert=true;
 d.drawer.innerHTML='<div class="modalTop">'+(d.history.length>1?button('back',ic('ChevronLeft',20),'back','返回'):'')+'<b>'+title+'</b>'+button('close',ic('X',19),'close','关闭')+'</div><div class="inner">'+body+'</div>';
 (one('input',d.drawer)||one('.close',d.drawer)).focus({preventScroll:true});
}
const productRows=ids=>'<div class="previewRows">'+map(ids,i=>product(i,'',right))+'</div>';
function filter(d,str){
 d.query=str;
 const s=str.toLowerCase().replaceAll(' ','');
 const ids=data.map((_,i)=>i).filter(i=>(data[i].join('')+'dx'+(1001+i)+'690000000'+(1001+i)).toLowerCase().replaceAll(' ','').includes(s));
 one('.results',d.drawer).innerHTML=ids.length?productRows(ids):'<p class="empty">试试「电钻」「手套」或「周转筐」</p>';
}
function details(d,act,back=false){
 const [a,n]=act.split(':'),i=Number(n);
 if(!back)d.history.push(act);
 if(a==='menu'){
  const titles={lead:'回到首页',trust:'鼎翔服务',quick:'快速配货',category:'品类导航',trades:'按工种配货',brands:'合作品牌',events:'活动专区',quality:'鼎翔严选',daily:'日常耗材',new:'本周上新',kits:'班组搭配',service:'服务中心',match:'工种清单',stock:'常购耗材',combo:'组合选购',batch:'整件采购',storage:'仓储周转',warehouse:'采购服务台',cut:'切割打磨',power:'电动工具',repair:'手动工具',protect:'工地防护',feature:'工种选物',recommend:'常用好物'};
  panel(d,'首页目录','<div class="toc">'+map(all('section',d.feed),(el,k)=>{let key=el.dataset.section;return button('goto:'+key,'<em>'+String(k+1).padStart(2,'0')+'</em>'+titles[key]+right)})+'</div>');
 }else if(a==='search'){
  panel(d,'查找商品','<label class="field">'+ic('Search',17)+'<input type="search" aria-label="输入商品名称或编码" placeholder="输入名称、编码或条码"></label><div class="results"></div>');
  const q=back?d.query:'';one('input',d.drawer).value=q;filter(d,q);
 }else if(a==='cats'){
  panel(d,'全部品类',categoryNav(categories.map((_,i)=>i)));
 }else if(a==='item'){
  panel(d,data[i][0],'<div class="detail">'+productImg(i)+'<p>'+data[i][1]+'　·　DX'+(1001+i)+'</p><b>登录后查看专属采购价</b><small>首页样式预览 · 商品及规格仅作示意</small></div>');
 }else if(a==='service'){
  panel(d,services[i][0],'<div class="serviceContent">'+ic(services[i][1],32)+'<b>鼎翔五金供应链</b><p>'+services[i][2]+'</p></div>');
 }else if(a==='basket'){
  panel(d,'购物车','<div class="empty">'+ic('ShoppingCart',30)+'<p>购物车暂时为空</p>'+cta('goto:top','继续逛逛')+'</div>');
 }else{
  const entry={list:lists,brand:brands,cat:categories,trade:trades}[a]?.[n];
  if(entry)panel(d,entry[0],(a==='trade'?image('trades',i,'sheetPhoto'):'')+productRows(entry.at(-1)));
 }
}
function activate(d,cmd){
 const [a,b]=cmd.split(':');
 if(a==='view'){show(+b);return}
 if(a==='goto')go(d,b);
 else if(a==='close')closePanel(d);
 else if(a==='back'){d.history.pop();details(d,d.history.at(-1),true)}
 else if(a==='slide')slide(d,+b);
 else if(a==='job'){
   for(const el of all('.chips button',d.node))el.classList.toggle('picked',el.dataset.to===cmd);
   one('.work',d.node).innerHTML=workList(+b);
 }else details(d,cmd);
}
for(const d of views){
 slide(d,0);
 const claim=()=>{leader=d;active=d.t};
 for(const e of ['pointerdown','wheel','focusin','touchstart'])d.node.addEventListener(e,claim,{passive:true});
 d.feed.addEventListener('scroll',()=>{mark(d);if(linked&&sideBySide&&leader===d)syncTo(d)},{passive:true});
 new ResizeObserver(()=>{if(!d.node.hidden)mark(d)}).observe(d.feed);
 d.node.addEventListener('click',e=>{
  if(e.target===d.veil){closePanel(d);return}
  const el=e.target.closest('[data-to]');if(!el)return;
  if(el.closest('.hero')&&performance.now()<d.dragEnd)return;
  activate(d,el.dataset.to);
 });
 d.node.addEventListener('input',e=>{if(e.target.matches('input'))filter(d,e.target.value)});
 d.hero.addEventListener('pointerdown',e=>{d.gesture={x:e.clientX,y:e.clientY};e.target.setPointerCapture(e.pointerId)});
 d.hero.addEventListener('pointerup',e=>{
   if(!d.gesture)return;
   const dx=e.clientX-d.gesture.x,dy=e.clientY-d.gesture.y;d.gesture=null;
   if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy)){d.dragEnd=performance.now()+300;slide(d,d.index+(dx<0?1:-1))}
 });
 d.hero.addEventListener('pointercancel',()=>d.gesture=null);
 for(const strip of all('.tradeStrip,.photos',d.feed)){
  strip.addEventListener('wheel',e=>{
   if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!strip.matches(':hover'))return;
   if(e.altKey){strip.scrollLeft+=e.deltaY;e.preventDefault()}
  },{passive:false});
  let drag;
  strip.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')drag={x:e.clientX,left:strip.scrollLeft}});
  strip.addEventListener('pointermove',e=>{if(drag&&e.buttons===1&&Math.abs(e.clientX-drag.x)>4){strip.setPointerCapture(e.pointerId);strip.style.scrollSnapType='none';strip.scrollLeft=drag.left+drag.x-e.clientX}});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])strip.addEventListener(evt,()=>{drag=null;strip.style.scrollSnapType=''});
 }
}
one('#sync').onclick=()=>{
 linked=!linked;one('#sync').setAttribute('aria-pressed',linked);
 if(linked){leader=views[active];syncTo(leader)}
};
one('.switch').onclick=e=>{const el=e.target.closest('button');if(el)show(Number(el.dataset.to.split(':')[1]))};
document.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.target.closest('.feed,.veil'))return;
 const d=views[active];if(d.veil.hidden){leader=d;d.feed.scrollTop+=e.deltaY}
},{passive:true});
document.addEventListener('keydown',e=>{
 const d=views[active];
 if(e.key==='Escape'){if(!d.veil.hidden)closePanel(d);else if(!narrow.matches)show(-1)}
 if(e.key==='Tab'&&!d.veil.hidden){
  const items=all('button,input',d.drawer);
  if(e.shiftKey&&e.target===items[0]){e.preventDefault();items.at(-1).focus()}
  else if(!e.shiftKey&&e.target===items.at(-1)){e.preventDefault();items[0].focus()}
 }
});
narrow.addEventListener('change',()=>show(narrow.matches?active:-1));
const requested=['blue','green','yellow'].indexOf(location.hash.slice(1));
show(requested);

