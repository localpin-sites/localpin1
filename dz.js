/* 261226 리뉴얼 시안에서 가져온 구간(비교표·WHAT YOU GET·작업물·브랜드 스토리·대표 카톡) 움직임 */
(function(){var d=document,R=d.documentElement,q=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;R.classList.add(still?'still':'js');
/* 화면에 들어오면 떠오르기 */
var io=new IntersectionObserver(function(a){a.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});q('.lpx .rv,.dz .rev').forEach(function(e){io.observe(e)});
/* WHAT YOU GET: 스크롤을 내리는 만큼 01 기획 → 05 마케팅 */
(function(){var s=d.getElementById('x-five');if(!s)return;var P=s.querySelector('.fv-pin'),L=q('.fv-l>li',s),n=-1;if(!P)return;
function go(i){if(i===n)return;n=i;L.forEach(function(e,j){e.classList.toggle('on',j==i);e.classList.toggle('was',j<i)})}
function tick(){var r=P.getBoundingClientRect(),run=P.offsetHeight-innerHeight,p=run>0?Math.min(1,Math.max(0,-r.top/run)):0;s.style.setProperty('--fp',Math.min(1,Math.max(0,(p*L.length-.5)/(L.length-1))).toFixed(4));go(Math.min(L.length-1,Math.floor(p*L.length*0.999)))}
L.forEach(function(e,i){var h=e.querySelector('.fv-h');if(h)h.addEventListener('click',function(){var run=P.offsetHeight-innerHeight,top=P.getBoundingClientRect().top+scrollY;scrollTo({top:top+run*(i+.5)/L.length,behavior:'smooth'})})});
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick()})();
/* 브랜드 스토리: 화면에 고정하고 4단계를 하나씩 */
(function(){var s=d.getElementById('x-story');if(!s)return;var p=s.querySelector('.pnx'),it=q('.od>div',s),k=42,n=-1,W=0;if(!p||!it.length)return;var b=d.createElement('div');p.replaceWith(b);b.append(p);
function fit(){if(innerWidth==W&&innerWidth<861)return;W=innerWidth;var on=!still&&innerHeight>=(W<861?590:660)&&W>=340;R.classList.toggle('hold',on);b.style.height=on?100+k*it.length+'svh':'';n=-1;go()}
function go(){if(!R.classList.contains('hold')){it.forEach(function(e){e.classList.add('on')});return}var r=b.getBoundingClientRect();if(!r.height)return;var m=Math.max(0,Math.min(it.length-1,Math.floor(-r.top/Math.max(1,r.height-innerHeight)*it.length)));if(m==n)return;n=m;it.forEach(function(e,i){e.classList.toggle('on',i==m);e.classList.toggle('was',i<m)})}
addEventListener('scroll',go,{passive:true});addEventListener('resize',fit);fit()})();
/* 작업물 영상: 화면에 보일 때만 */
var vs=q('.lpx video'),off=still;if(vs.length){var vo=new IntersectionObserver(function(a){a.forEach(function(e){var v=e.target,r=e.intersectionRatio;if(r===0){v._in=false;v.pause();if(v.src)v.currentTime=0;return}if(!off&&!v.src)v.src=v.dataset.src;/* 절반쯤 보일 때 처음부터 재생 */if(r>=.45){v._in=true;if(!off)v.play().catch(function(){})}})},{threshold:[0,.01,.45]});vs.forEach(function(v){v.muted=true;vo.observe(v)});
q('.lpx .vp').forEach(function(b){function l(){q('.lpx .vp').forEach(function(x){x.textContent=off?'영상 재생하기':'영상 멈추기';x.setAttribute('aria-pressed',off)})}l();b.onclick=function(){off=!off;l();vs.forEach(function(v){if(off)v.pause();else if(v._in){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}})}})}
})();
