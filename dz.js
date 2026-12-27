/* 261226 리뉴얼 시안에서 가져온 구간(비교표·WHAT YOU GET·작업물·브랜드 스토리·대표 카톡) 움직임 */
(function(){var d=document,R=d.documentElement,q=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;R.classList.add(still?'still':'js');
/* 화면에 들어오면 떠오르기 */
var io=new IntersectionObserver(function(a){a.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});q('.lpx .rv,.dz .rev').forEach(function(e){io.observe(e)});
/* 휴대폰: 화면 고정 구간은 한 번 밀 때 한 칸만. 세게 밀어도 첫 칸에서 멈췄다가 시작 (PC 휠은 스크롤 위치 그대로) */
var touch=matchMedia('(pointer:coarse)').matches;
function pager(box,st,N,show,live){var cur=-1,g='',t=false,mv=false,i0=0,x0=0,y0=0,dir='',tm=0;
function top(){return box.getBoundingClientRect().top}function run(){return Math.max(1,box.offsetHeight-st.offsetHeight)}
function idx(){return Math.round(Math.min(1,Math.max(0,-top()/run()))*(N-1))}
function set(i){cur=i;show(i)}
function to(i){set(i);var y=Math.round(top()+scrollY+run()*i/(N-1));if(Math.abs(y-scrollY)>1){if(y<scrollY&&!t)window.lpHold=Date.now();scrollTo({top:y,behavior:'instant'})}}
function inside(){var a=top();return a<=1&&-a<=run()+1}
function idle(){clearTimeout(tm);tm=setTimeout(function(){if(t||!live())return;var k=g;g='';if(k&&k!='out'&&inside())to(cur)},160)}
d.addEventListener('touchstart',function(e){t=true;mv=false;dir='';if(e.touches.length>1||!live()){g='';return}x0=e.touches[0].clientX;y0=e.touches[0].clientY;g=top()>1?'above':inside()?'in':'below';if(g=='in'&&cur<0)set(idx());i0=cur},{passive:true,capture:true});
d.addEventListener('touchmove',function(){mv=true},{passive:true,capture:true});
['touchend','touchcancel'].forEach(function(n){d.addEventListener(n,function(e){if(!e.touches.length){t=false;idle()}},{passive:true,capture:true})});
d.addEventListener('click',function(){g=''},true);
box.addEventListener('touchmove',function(e){if(g!='in'||dir=='free'||e.touches.length>1)return;var dx=x0-e.touches[0].clientX,dy=y0-e.touches[0].clientY;
if(!dir){if(!dy)return;if(Math.abs(dx)>Math.abs(dy)||!e.cancelable||(dy>0?i0==N-1:i0==0)){dir='free';if(dy>0?i0==N-1:i0==0)g='out';return}dir='step'}
if(e.cancelable)e.preventDefault();if(dir=='step'&&Math.abs(dy)>=24){dir='done';to(Math.max(0,Math.min(N-1,i0+(dy>0?1:-1))))}},{passive:false});
function tick(){if(!live())return;if(g=='above'&&mv&&top()<0){if(t)set(0);else to(0);idle();return}
var i=idx();if(g=='in'){i=dir=='done'?cur:Math.max(i0-1,Math.min(i0+1,i));/* 튕긴 힘이 남아 있으면 그 칸에 붙잡기 */if(!t&&mv){to(i);idle();return}}if(i!=cur)set(i);if(g)idle()}
addEventListener('scroll',tick,{passive:true});return tick}
/* WHAT YOU GET: 스크롤을 내리는 만큼 01 기획 → 05 마케팅 */
(function(){var s=d.getElementById('x-five');if(!s)return;var P=s.querySelector('.fv-pin'),L=q('.fv-l>li',s),n=-1;if(!P)return;
function go(i){if(i===n)return;n=i;L.forEach(function(e,j){e.classList.toggle('on',j==i);e.classList.toggle('was',j<i)})}
function tick(){var r=P.getBoundingClientRect(),run=P.offsetHeight-innerHeight,p=run>0?Math.min(1,Math.max(0,-r.top/run)):0;s.style.setProperty('--fp',Math.min(1,Math.max(0,(p*L.length-.5)/(L.length-1))).toFixed(4));go(Math.min(L.length-1,Math.floor(p*L.length*0.999)))}
var S=P.querySelector('.fv-st');if(touch&&S){var pt=pager(P,S,L.length,function(i){s.style.setProperty('--fp',i/(L.length-1));go(i)},function(){return true});L.forEach(function(e,i){var h=e.querySelector('.fv-h');if(h)h.addEventListener('click',function(){scrollTo({top:P.getBoundingClientRect().top+scrollY+(P.offsetHeight-S.offsetHeight)*i/(L.length-1),behavior:'instant'})})});addEventListener('resize',pt);pt();return}
L.forEach(function(e,i){var h=e.querySelector('.fv-h');if(h)h.addEventListener('click',function(){var run=P.offsetHeight-innerHeight,top=P.getBoundingClientRect().top+scrollY;scrollTo({top:top+run*(i+.5)/L.length,behavior:'smooth'})})});
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick()})();
/* 브랜드 스토리: 화면에 고정하고 4단계를 하나씩 */
(function(){var s=d.getElementById('x-story');if(!s)return;var p=s.querySelector('.pnx'),it=q('.od>div',s),k=42,n=-1,W=0;if(!p||!it.length)return;var b=d.createElement('div');p.replaceWith(b);b.append(p);
function fit(){if(innerWidth==W&&innerWidth<861)return;W=innerWidth;var on=!still&&innerHeight>=(W<861?590:660)&&W>=340;R.classList.toggle('hold',on);b.style.height=on?100+k*it.length+'svh':'';n=-1;go()}
function go(){if(!R.classList.contains('hold')){it.forEach(function(e){e.classList.add('on')});return}var r=b.getBoundingClientRect();if(!r.height)return;var m=Math.max(0,Math.min(it.length-1,Math.floor(-r.top/Math.max(1,r.height-innerHeight)*it.length)));if(m==n)return;n=m;it.forEach(function(e,i){e.classList.toggle('on',i==m);e.classList.toggle('was',i<m)})}
if(touch){var pg=pager(b,p,it.length,function(m){it.forEach(function(e,i){e.classList.toggle('on',i==m);e.classList.toggle('was',i<m)})},function(){return R.classList.contains('hold')}),g0=go;go=function(){if(R.classList.contains('hold'))pg();else g0()}}
else addEventListener('scroll',go,{passive:true});addEventListener('resize',fit);fit()})();
/* 작업물 영상: 화면에 보일 때만 */
var vs=q('.lpx video'),off=still;if(vs.length){var vo=new IntersectionObserver(function(a){a.forEach(function(e){var v=e.target,r=e.intersectionRatio;if(r===0){v._in=false;v.pause();if(v.src)v.currentTime=0;return}if(!off&&!v.src)v.src=v.dataset.src;/* 절반쯤 보일 때 처음부터 재생 */if(r>=.45){v._in=true;if(!off)v.play().catch(function(){})}})},{threshold:[0,.01,.45]});vs.forEach(function(v){v.muted=true;vo.observe(v)});
q('.lpx .vp').forEach(function(b){function l(){q('.lpx .vp').forEach(function(x){x.textContent=off?'영상 재생하기':'영상 멈추기';x.setAttribute('aria-pressed',off)})}l();b.onclick=function(){off=!off;l();vs.forEach(function(v){if(off)v.pause();else if(v._in){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}})}})}
})();
