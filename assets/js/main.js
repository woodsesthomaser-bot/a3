(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var R=1,A=0;var FAB=[['Ripstop shell','Light and tough, a packable shell for wet, active days.',[-5,22],[.6,1,1.4],[.6,1.1,1.3,1.2]],['Waxed cotton','Classic and hard wearing, it sheds showers and blocks wind.',[2,16],[.9,1.3,.7],[1.3,1.1,.8,.6]],['Melton wool','Dense felted wool that holds warmth on cold dry days.',[-8,10],[1.3,.8,.3],[1.3,1,.6,.5]],['Fleece','Warm, light and quick drying, best as a mid layer on dry days.',[0,14],[1.2,.6,.2],[.9,1.1,1.1,.9]],['Softshell','Stretchy and breathable for active days in wind and drizzle.',[0,16],[1,1.1,.6],[.7,1.1,1.3,1.4]],['Down jacket','The warmest choice for deep, dry cold.',[-25,4],[1.2,.9,.4],[1,1,.8,.6]]];
function fm(){var t=+$('fm-t').value;$('fm-tv').textContent=t;var sc=FAB.map(function(f){var lo=f[2][0],hi=f[2][1],tp=t<lo?Math.max(0,1-(lo-t)/10):t>hi?Math.max(0,1-(t-hi)/8):1;return Math.round(Math.min(100,tp*f[3][R]*f[4][A]*70));});
 var bi=sc.indexOf(Math.max.apply(null,sc));$('fm-b').textContent=FAB[bi][0];$('fm-d').textContent=FAB[bi][1]+(R===2&&bi!==0?' Add a waterproof shell over it for steady rain.':'');
 $('fm-l').innerHTML=FAB.map(function(f,i){return '<div class="'+(i===bi?'best':'')+'"><span>'+f[0]+'</span><i style="--v:'+sc[i]+'%"></i><b>'+sc[i]+'</b></div>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('fm-t')){$('fm-t').addEventListener('input',fm);grp('fm-r',function(v){R=+v;},fm);grp('fm-a',function(v){A=+v;},fm);fm();}
var SZ=['XS','S','M','L','XL','XXL'],CH=[91,97,104,112,120,128],ARM=[60,62,64,66,67,68],FT=1,LY=0;
function ft(){var c=+$('ft-c').value,a=+$('ft-a').value;$('ft-cv').textContent=c;$('ft-av').textContent=a;var e=c+[0,4,8][LY]+[-2,0,2][FT],i=0;while(i<5&&e>CH[i])i++;var over=e>CH[5];
 $('ft-s').innerHTML=SZ.map(function(s,k){return '<span class="'+(k===i?'on':'')+'">'+s+'</span>';}).join('');$('ft-r').textContent=over?'XXL+':SZ[i];
 var d=a-ARM[i],sl=d>2?'Your arms are longer than average for this size, so look for a tall or long fit, or try the next size for sleeves.':d<-2?'Sleeves may run long; adjustable cuffs or a short fit will help.':'Sleeve length should be right for this size.';
 $('ft-n').textContent=(over?'You are above our chart, so check brands with extended sizes. ':'')+['Slim fit sits close, so stick to thin layers.','Regular fit leaves room to move.','Relaxed fit drapes loosely and layers easily.'][FT]+' '+sl;$('ft-j').style.transform='scale('+(0.86+i*0.04)+',1)';$('ft-pull').setAttribute('y',60+i*14);}
if($('ft-c')){$('ft-c').addEventListener('input',ft);$('ft-a').addEventListener('input',ft);grp('ft-f',function(v){FT=+v;},ft);grp('ft-l',function(v){LY=+v;},ft);ft();}
})();
