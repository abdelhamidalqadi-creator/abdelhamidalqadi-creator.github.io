(function(){
  var d=document, h=d.documentElement;
  var lb=d.querySelector('.lang-btn');
  if(lb) lb.addEventListener('click',function(){
    var l=h.lang==='ar'?'en':'ar';
    h.lang=l; h.dir=l==='ar'?'rtl':'ltr';
    try{localStorage.setItem('lang',l)}catch(e){}
  });
  var mb=d.querySelector('.menu-btn'), nav=d.querySelector('.main-nav');
  if(mb) mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  if(nav) nav.addEventListener('click',function(e){if(e.target.closest('a'))nav.classList.remove('open')});
  // gallery filter
  var chips=d.querySelectorAll('.chip');
  function filter(c){
    chips.forEach(function(x){x.classList.toggle('on',x.dataset.cat===c)});
    d.querySelectorAll('.gallery figure').forEach(function(f){f.hidden=!(c==='all'||f.dataset.cat===c)});
  }
  chips.forEach(function(c){c.addEventListener('click',function(){filter(c.dataset.cat);try{history.replaceState(null,'','#'+c.dataset.cat)}catch(e){}})});
  var hash=(location.hash||'').slice(1);
  if(chips.length&&hash&&d.querySelector('.chip[data-cat="'+hash+'"]')) filter(hash);
  // lightbox
  var box=d.querySelector('.lightbox'); if(!box) return;
  var img=box.querySelector('img'), links=[], idx=0;
  function visible(){return Array.prototype.filter.call(d.querySelectorAll('a.lb'),function(a){return !a.closest('[hidden]')})}
  function show(i){idx=(i+links.length)%links.length;img.src=links[idx].href}
  d.addEventListener('click',function(e){
    var a=e.target.closest('a.lb'); if(!a) return;
    e.preventDefault(); links=visible(); show(links.indexOf(a)); box.hidden=false; d.body.style.overflow='hidden';
  });
  function close(){box.hidden=true;d.body.style.overflow=''}
  box.querySelector('.lb-x').onclick=close;
  box.querySelector('.lb-p').onclick=function(){show(idx-1)};
  box.querySelector('.lb-n').onclick=function(){show(idx+1)};
  box.addEventListener('click',function(e){if(e.target===box)close()});
  d.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
})();

(function(){var h=document.querySelector('.site-header');if(!h)return;
function f(){h.classList.toggle('scrolled',window.scrollY>40)}f();window.addEventListener('scroll',f,{passive:true});
var mb=document.querySelector('.menu-btn'),nav=document.querySelector('.main-nav');
if(mb&&nav){var sync=function(){h.classList.toggle('open-menu',nav.classList.contains('open'))};
mb.addEventListener('click',function(){setTimeout(sync,0)});nav.addEventListener('click',function(){setTimeout(sync,0)});}
})();
(function(){var h=document.querySelector('.site-header');if(!h)return;
function lum(c){var m=c.match(/[\d.]+/g);if(!m)return null;var a=m.length>3?+m[3]:1;if(a<0.5)return null;return (0.299*m[0]+0.587*m[1]+0.114*m[2])/255}
function upd(){var els=document.elementsFromPoint(window.innerWidth*0.6,Math.round(h.getBoundingClientRect().top+36)),dark=true;
for(var i=0;i<els.length;i++){var e=els[i];if(h.contains(e))continue;if(e.tagName==='IMG'||e.tagName==='VIDEO'){dark=true;break}
var n=e,l=null;while(n&&n.nodeType===1){l=lum(getComputedStyle(n).backgroundColor);if(l!==null)break;n=n.parentElement}
if(l===null)l=1;dark=l<0.55;break}
h.classList.toggle('ink',!dark&&!h.classList.contains('open-menu'));
var lg=document.querySelector('.logo-fixed'),r=lg.getBoundingClientRect(),x=r.left+r.width/2,els2=document.elementsFromPoint(x,Math.max(36,Math.min(window.innerHeight-1,36))),d2=true;
for(var j=0;j<els2.length;j++){var e2=els2[j];if(h.contains(e2)&&!e2.closest('.main-nav'))continue;if(e2.closest&&e2.closest('.main-nav'))continue;if(e2.tagName==='IMG'||e2.tagName==='VIDEO'){d2=true;break}var n2=e2,l2=null;while(n2&&n2.nodeType===1){l2=lum(getComputedStyle(n2).backgroundColor);if(l2!==null)break;n2=n2.parentElement}if(l2===null)l2=1;d2=l2<0.55;break}
lg.classList.toggle('lk',!d2)}
upd();window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
var mb=document.querySelector('.menu-btn');if(mb)mb.addEventListener('click',function(){setTimeout(upd,10)});
})();
