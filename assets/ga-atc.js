/* GA: Shared reliable Add-to-Cart queue, animation & Dawn CartDrawer integration */
(function(){
var d=document,w=window,S=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches,Q=Promise.resolve(),A={},snap=null,tT;
var rt=function(){return(w.Shopify&&w.Shopify.routes&&w.Shopify.routes.root)||'/';};
var say=function(m){var r=d.getElementById('GaCartStatus');if(!r)return;r.textContent='';setTimeout(function(){r.textContent=m;},20);};
var cnt=function(n){if(typeof n!=='number')return;d.querySelectorAll('[data-ga-cart-count]').forEach(function(e){e.textContent=n;if(e.classList.contains('ga-bottom-nav__badge'))e.hidden=n<=0;});var b=d.getElementById('cart-icon-bubble');if(b)b.setAttribute('aria-label','Cart, '+n+' items');};
var cartEl=function(){var a=[d.querySelector('[data-ga-bottom-cart]'),d.getElementById('cart-icon-bubble')];for(var i=0;i<a.length;i++){var e=a[i];if(!e)continue;var r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none')return e;}return null;};
var bounce=function(t){if(S||!t)return;t.classList.remove('ga-cart-bounce');void t.offsetWidth;t.classList.add('ga-cart-bounce');setTimeout(function(){t.classList.remove('ga-cart-bounce');},450);};
function fly(img,tgt){
  if(S||!img||!tgt)return;var src=img.currentSrc||img.src;if(!src)return;
  var f=img.getBoundingClientRect(),to=tgt.getBoundingClientRect();if(f.width<1||to.width<1)return;
  var sx=f.left+f.width/2-32,sy=f.top+f.height/2-32,ex=to.left+to.width/2-32,ey=to.top+to.height/2-32,cx=(sx+ex)/2,cy=Math.min(sy,ey)-90;
  var el=d.createElement('img');el.src=src;el.alt='';el.className='ga-atc-fly';el.setAttribute('aria-hidden','true');d.body.appendChild(el);
  if(el.animate){var k=[];for(var i=0;i<=10;i++){var t=i/10,v=1-t,x=v*v*sx+2*v*t*cx+t*t*ex,y=v*v*sy+2*v*t*cy+t*t*ey;k.push({transform:'translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+(1-.68*t).toFixed(2)+')',opacity:t>.78?1-(t-.78)/.22:1});}var an=el.animate(k,{duration:540,easing:'cubic-bezier(.22,1,.36,1)'});an.onfinish=an.oncancel=function(){el.remove();};}else el.remove();
}
function toast(m){
  var t=d.getElementById('GaAtcToast');
  if(!t){t=d.createElement('div');t.id='GaAtcToast';t.className='ga-atc-toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.innerHTML='<span></span><a href="'+rt()+'cart" class="ga-atc-toast__link">View cart</a>';var l=t.querySelector('a');l.addEventListener('click',function(e){var dr=d.querySelector('cart-drawer');if(dr&&dr.open&&!d.body.classList.contains('template-cart')){e.preventDefault();t.classList.remove('is-open');dr.open(l);}});d.body.appendChild(t);}
  t.querySelector('span').textContent=m||'Added, view cart';t.classList.add('is-open');clearTimeout(tT);tT=setTimeout(function(){t.classList.remove('is-open');},3800);
}
function saveSnap(c){if(!c||!Array.isArray(c.items))return;snap={};c.items.forEach(function(i){var k=String(i.variant_id||i.id);snap[k]=(snap[k]||0)+(i.quantity||0);});}
async function readCart(){var r=await fetch(rt()+'cart.js',{headers:{Accept:'application/json'},cache:'no-store'});if(!r.ok)throw 0;var c=await r.json();saveSnap(c);cnt(c.item_count);return c;}
function secs(){var dr=d.querySelector('cart-drawer');return dr&&dr.getSectionsToRender?dr.getSectionsToRender().map(function(s){return s.id;}).join(','):'cart-drawer,cart-icon-bubble';}
async function sync(sd,open){
  var dr=d.querySelector('cart-drawer');
  if(dr&&sd){try{
    if(open&&dr.renderContents&&sd['cart-drawer'])dr.renderContents({sections:sd});
    else{
      if(sd['cart-drawer']){var doc=new DOMParser().parseFromString(sd['cart-drawer'],'text/html'),nx=doc.querySelector('#CartDrawer'),cu=dr.querySelector('#CartDrawer');if(nx&&cu)cu.innerHTML=nx.innerHTML;dr.classList.toggle('is-empty',!!doc.querySelector('cart-drawer.is-empty'));var ov=dr.querySelector('#CartDrawer-Overlay');if(ov&&dr.close)ov.addEventListener('click',dr.close.bind(dr));}
      if(sd['cart-icon-bubble']){var bd=new DOMParser().parseFromString(sd['cart-icon-bubble'],'text/html'),nb=bd.querySelector('.shopify-section'),cb=d.getElementById('cart-icon-bubble');if(nb&&cb)cb.innerHTML=nb.innerHTML;}
    }
  }catch(_){}}
  try{return(await readCart()).item_count;}catch(_){return null;}
}
function setAdd(b){
  if(!b)return;b.classList.add('ga-atc-btn','is-adding');b.classList.remove('is-added');
  if(!b.dataset.gaPrevHtml)b.dataset.gaPrevHtml=b.innerHTML;
  if(!b.dataset.gaW){var W=Math.ceil(b.getBoundingClientRect().width);if(W>0){b.dataset.gaW=W;b.style.minWidth=W+'px';}}
  b.disabled=true;b.setAttribute('aria-busy','true');
  b.innerHTML='<span class="ga-atc-inner">Adding<span class="ga-atc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>';
}
function setDone(b){
  if(!b)return;b.classList.remove('is-adding');b.classList.add('is-added');b.removeAttribute('aria-busy');
  b.innerHTML='<span class="ga-atc-inner"><svg class="ga-atc-tick" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.5 9.5l3.5 3.5 7.5-8"/></svg>Added</span>';
}
function reset(b){
  if(!b)return;b.classList.remove('is-adding','is-added','is-pressing');b.removeAttribute('aria-busy');
  b.style.minWidth='';delete b.dataset.gaW;
  var ok=b.dataset.available!=='false';b.disabled=!ok;
  b.innerHTML=ok?(b.dataset.gaPrevHtml||b.dataset.defaultLabel||'Add to cart'):'Sold out';
  delete b.dataset.gaPrevHtml;
}
function err(el,m){if(el){el.textContent=m;el.hidden=false;}say(m);}
async function done(o,body){
  var t=cartEl();try{if(navigator.vibrate)navigator.vibrate(15);}catch(_){}
  fly(o.imgEl,t);setDone(o.btn);
  if(body&&body.sections){var n=await sync(body.sections,!!o.openDrawer);bounce(t);say('Added to cart.'+(n!==null?' '+n+' items in cart.':''));}
  else{bounce(t);say('Added to cart.');try{await readCart();}catch(_){}}
  if(typeof publish==='function'&&typeof PUB_SUB_EVENTS!=='undefined'&&body){try{publish(PUB_SUB_EVENTS.cartUpdate,{source:'ga-atc',cartData:body});}catch(_){}}
  if(o.showToast)toast('Added, view cart');if(o.onSuccess)o.onSuccess(body);
  setTimeout(function(){if(o.btn&&o.btn.isConnected)reset(o.btn);},1500);
}
async function run(o){
  var it=o.items||[],b=o.btn,e=o.errEl;if(!it.length)return;
  if(e){e.hidden=true;e.textContent='';}
  var bef=snap?Object.assign({},snap):null;setAdd(b);
  var ac=w.AbortController?new AbortController():null,tm=ac?setTimeout(function(){ac.abort();},1e4):null,r,body;
  try{
    r=await fetch(rt()+'cart/add.js',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:it,sections:secs()}),signal:ac?ac.signal:undefined});
    if(tm)clearTimeout(tm);
  }catch(_){
    if(tm)clearTimeout(tm);var ok=false;
    try{await readCart();if(bef)ok=it.every(function(i){var k=String(i.id);return((snap&&snap[k])||0)>=(bef[k]||0)+(i.quantity||1);});}catch(__){}
    if(ok)return done(o,null);
    reset(b);return err(e,navigator.onLine===false?'You appear offline. Check your connection and try again.':'Connection interrupted. Please check your cart before trying again.');
  }
  try{body=await r.json();}catch(_){body={};}
  if(r.status===429){var ra=parseInt(r.headers&&r.headers.get&&r.headers.get('Retry-After'),10);await new Promise(function(z){setTimeout(z,Math.min(Math.max((ra||2)*1000,1200),3000));});reset(b);return err(e,'Too many requests right now. Please try again in a moment.');}
  if(!r.ok){var m=(body&&(body.description||body.message))||'Could not add to cart. Please try again.';reset(b);if(typeof publish==='function'&&typeof PUB_SUB_EVENTS!=='undefined'){try{publish(PUB_SUB_EVENTS.cartError,{source:'ga-atc',errors:m,message:m});}catch(_){}}return err(e,m);}
  return done(o,body);
}
function enqueue(o){var k=o.variantKey||(o.items||[]).map(function(i){return i.id;}).join(',');if(!k||A[k])return Promise.resolve();A[k]=1;Q=Q.then(function(){return run(o);}).catch(function(){reset(o.btn);}).then(function(){delete A[k];});return Q;}
w.addEventListener('pageshow',function(e){if(e.persisted){d.querySelectorAll('.ga-atc-btn.is-adding,.ga-atc-btn.is-added').forEach(reset);readCart().catch(function(){});}});
if(typeof subscribe==='function'&&typeof PUB_SUB_EVENTS!=='undefined'){try{subscribe(PUB_SUB_EVENTS.cartUpdate,function(e){if(e&&e.cartData&&typeof e.cartData.item_count==='number'){cnt(e.cartData.item_count);saveSnap(e.cartData);}});}catch(_){}}
w.GaAtc={enqueue:enqueue,applyCount:cnt,syncCart:sync,announce:say,readCart:readCart};
})();
