(function(){var d=document,r=d.documentElement,q=function(s,c){return[].slice.call((c||d).querySelectorAll(s))},$=function(s){return d.querySelector(s)};
var cap=/still/.test(location.search),still=cap||matchMedia('(prefers-reduced-motion:reduce)').matches;r.classList.add(still?'still':'js');if(still&&!cap)r.style.setProperty('--vh','100svh');
var one=d.body.classList.contains('one'),L=q('.sl li'),T=$('.sb span'),P=q('.pr li'),K=q('.route li'),as=$('#ask'),me=$('#merge'),st=$('#steps'),bar=$('.bar'),ct=$('#contact'),res=$('#result'),m=$('#menu');
var cl=function(x){return Math.max(0,Math.min(1,x))},io2=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
function pg(e,lead){var b=e.getBoundingClientRect(),h=innerHeight;return cl((-b.top+h*(lead||0))/Math.max(1,b.height-h+h*(lead||0)))}
/* 검색창: 원장님 고민이 한 글자씩 입력된다 */
var cur=-1,ty=0;function type(i){if(i==cur)return;cur=i;L.forEach(function(e,k){e.classList.toggle('on',k==i)});clearInterval(ty);var s=L[i].textContent,n=0;if(still){T.textContent=s;return}T.textContent='';ty=setInterval(function(){T.textContent=s.slice(0,++n);if(n>=s.length)clearInterval(ty)},38)}
var M=0;function f(){var H=as&&as.getClientRects().length;if(!H){bar.classList.toggle('on',scrollY>innerHeight*.4);return}var p=still?0:pg(as,.3);type(Math.min(4,Math.floor(p*5.2)));
p=still?1:pg(me);M=io2(cl((p-.05)/.45));me.style.setProperty('--p',M);me.style.setProperty('--q',cl((M-.72)/.28));me.classList.toggle('one',M>.8);P.forEach(function(e,i){e.classList.toggle('on',p>.56+i*.09)});
p=still?1:pg(st,.35);st.style.setProperty('--b',cl((p-.08)/.74));K.forEach(function(e,i){e.classList.toggle('on',p>[.2,.46,.7][i])});st.classList.toggle('done',p>.8);
var h=innerHeight,s=st.getBoundingClientRect();bar.classList.toggle('on',res.getBoundingClientRect().top<h*.5&&!(s.top<h*.5&&s.bottom>h*.6)&&ct.getBoundingClientRect().top>h*.8)}
var tk=0;function rq(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;f()})}}addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);
/* 동네 지도: 손님들이 길을 따라 다니다가 업장 핀으로 모인다 */
var core=$('.core');q('.town').forEach(function(c){var x=c.getContext('2d'),mg=c.closest("section")==me,TX=q("h1,h2,.sa,.lead,.map .btn",c.closest("section")),S=[],bg=d.createElement('canvas'),w,h,G,on=0,N=innerWidth<700?16:34;
for(var i=0;i<N;i++)S.push({v:i%2,l:Math.random(),t:Math.random(),s:(Math.random()<.5?-1:1)*(.5+Math.random()*.7),e:Math.random()});
function seed(n){n=Math.sin(n*127.1)*43758.5;return n-Math.floor(n)}
function size(){var D=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;G=Math.max(120,Math.min(190,w/8));[c,bg].forEach(function(k){k.width=w*D;k.height=h*D;k.getContext('2d').setTransform(D,0,0,D,0,0)});var b=bg.getContext('2d'),a,o,r;b.fillStyle='#EFF3EB';b.fillRect(0,0,w,h);
for(a=-1;a*G<w;a++)for(o=-1;o*G<h;o++){r=seed(a*13+o*7+3);b.fillStyle=r>.84?'#D6E8D2':r>.45?'#E7ECE2':'#EAEEE5';b.beginPath();b.roundRect(a*G+13,o*G+13,G-26,G-26,10);b.fill()}
b.strokeStyle='#F8FAF6';b.lineWidth=15;b.beginPath();for(a=0;a*G<w+G;a++){b.moveTo(a*G,0);b.lineTo(a*G,h)}for(o=0;o*G<h+G;o++){b.moveTo(0,o*G);b.lineTo(w,o*G)}b.stroke();b.strokeStyle='#CFE3E6';b.lineWidth=30;b.beginPath();b.moveTo(-30,h*.93);b.bezierCurveTo(w*.3,h*.7,w*.62,h*1.1,w+30,h*.78);b.stroke()}
function draw(n){if(!w||!h)return;x.drawImage(bg,0,0,w,h);var cx=0,cy=0;if(mg){var b=core.getBoundingClientRect(),k=c.getBoundingClientRect();cx=b.left-k.left+b.width/2;cy=b.top-k.top+b.height*.95}
var o=c.getBoundingClientRect(),R=TX.map(function(e){var r=e.getBoundingClientRect();return[r.left-o.left-6,r.top-o.top-6,r.right-o.left+6,r.bottom-o.top+6]});S.forEach(function(s){var len=(s.v?h:w)+40,p=((s.t*len+n*.026*s.s)%len+len)%len-20,ln=Math.round(s.l*(s.v?w:h)/G)*G,X=s.v?ln:p,Y=s.v?p:ln,u=mg?io2(cl(M*1.5-s.e*.5)):0;
/* 길을 따라 꺾어서 핀 아래로 */
if(u){var k=cl(u*2),z=cl(u*2-1);if(s.v){Y+=(cy-Y)*k;X+=(cx-X)*z}else{X+=(cx-X)*k;Y+=(cy-Y)*z}}if(R.some(function(r){return X>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3]}))return;x.globalAlpha=1-cl((u-.9)*10);x.fillStyle='#fff';x.beginPath();x.arc(X,Y,7,0,6.3);x.fill();x.fillStyle='#2C8F5B';x.beginPath();x.arc(X,Y,4.6,0,6.3);x.fill()});x.globalAlpha=1}
function loop(n){if(!on)return;draw(n);requestAnimationFrame(loop)}
size();addEventListener('resize',function(){size();if(still)draw(0)});if(still){f();draw(0)}else new IntersectionObserver(function(a){var v=a[a.length-1].isIntersecting;if(v&&!on){on=1;requestAnimationFrame(loop)}else if(!v)on=0}).observe(c)});
if(still)q('.rv,.rev').forEach(function(e){e.classList.add('on')});else{var io=new IntersectionObserver(function(a){a.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});q('.rv,.rev').forEach(function(e){io.observe(e)})}
f();
var hb=$('.ham');function t(o){m.hidden=!o;hb.setAttribute('aria-expanded',o);hb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');d.body.style.overflow=o?'hidden':'';f()}hb.onclick=function(){t(m.hidden)};m.onclick=function(e){if(e.target.closest('a'))t(false)};d.addEventListener('keydown',function(e){if(e.key=='Escape')t(false)});
/* 작업물 영상: 화면에 보일 때만 튼다 */
var vs=q('video'),off=still;var vo=new IntersectionObserver(function(a){a.forEach(function(e){var v=e.target,r=e.intersectionRatio;if(r===0){v._in=false;v.pause();if(v.src)v.currentTime=0;return}if(!off&&!v.src)v.src=v.dataset.src;/* 절반쯤 보일 때 처음부터 재생 */if(r>=.45){v._in=true;if(!off)v.play().catch(function(){})}})},{threshold:[0,.01,.45]});vs.forEach(function(v){v.muted=true;vo.observe(v)});
q('.vp').forEach(function(b){function l(){q('.vp').forEach(function(x){x.textContent=off?'영상 재생하기':'영상 멈추기';x.setAttribute('aria-pressed',off)})}l();b.onclick=function(){off=!off;l();vs.forEach(function(v){if(off)v.pause();else if(v._in){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}})}});
/* 구성 찾기: 부족한 곳만 골라 맞는 구성 하나를 보여 준다 */
var plan='';try{plan=sessionStorage.lpPlan||''}catch(e){}
function fp(){var e=$('.fp');if(e){e.hidden=!plan;e.textContent='고르신 구성: '+plan}}window.lpPlan=function(t){plan=t;try{sessionStorage.lpPlan=t}catch(e){}fp()};
q('.pick').forEach(function(k){var R=JSON.parse(k.dataset.pr),has={},care=1,g=function(s){return k.querySelector(s)};
function go(){var n=['H','P','B'].filter(function(x){return !has[x]}).join(''),N={H:'홈페이지',P:'플레이스',B:'블로그'},t=n.split('').map(function(x){return N[x]}).join(' + '),K={H:'homeStd',P:'place',B:'blogBuild',HP:'placeHome',PB:'placeBlog',HPB:'allInOne'},a,b,m;
if(!n){g('h3').textContent='검색광고부터 점검';a=R.searchAd+'만원';b='진단 뒤 안내';m='세 채널이 잘 되어 있다면 새로 만들 필요가 없습니다. 광고와 연결 상태부터 살펴봅니다.'}
else{g('h3').textContent=t+' 구축';a=(n=='HB'?+R.homeStd+ +R.blogBuild:R[K[n]])+'만원'+(n.indexOf('H')>=0?'부터':'');var hm=n.indexOf('H')>=0;
b=care?'월 '+R[hm?'growthHome':'growth']+'만원':'0원';m=care?(hm?'홈페이지, 플레이스, 블로그, 검색광고를 매달 관리합니다. 4개월차부터는 월 '+R.growthHomeMember+'만원입니다.':'플레이스, 블로그, 검색광고를 매달 관리합니다. 최소 3개월입니다.'):'구축만 하셔도 됩니다. 무상 보완이 끝난 뒤에는 직접 관리하실 방법을 알려 드립니다.';
if(hm||n=='PB')m+=(n=='HB'||n=='H')?' 검색광고 세팅은 '+R.searchAd+'만원입니다.':n=='PB'?'':' 검색광고 세팅은 '+R.searchAdd+'만원에 더할 수 있습니다.'}
if(!n&&!care)b='0원';g('.p1v').textContent=a;g('.p2v').textContent=b;g('.pm').textContent=m;k._t=g('h3').textContent+(care&&n?' + 매달 성장관리':'')}
k.addEventListener('click',function(e){var b=e.target.closest('button');if(b){if(b.dataset.h){has[b.dataset.h]=!has[b.dataset.h];b.setAttribute('aria-pressed',has[b.dataset.h])}else{care=+b.dataset.c;q('[data-c]',k).forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.c==care)})}go()}else if(e.target.closest('a')){plan=k._t;try{sessionStorage.lpPlan=plan}catch(x){}fp()}});go()});fp();
/* 한 파일 시안: 페이지 이동 */
function show(n,h){q('main[data-pg]').forEach(function(e){e.hidden=e.dataset.pg!=n});q('.top nav a,.menu a').forEach(function(a){var k=a.getAttribute('href').replace('.html','');if(k==n||(k=='service'&&/^(homepage|place|blog|searchad|care)$/.test(n)&&a.closest('.top')&&!a.closest('.dp')))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});dispatchEvent(new Event('resize'));var e=h&&$('#'+h);e?e.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'});f()}
if(one){d.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var x=/^([a-z]+)\.html(?:#(\w+))?$/.exec(a.getAttribute('href')||'');if(!x)return;e.preventDefault();history.pushState([x[1],x[2]],'');show(x[1],x[2])});addEventListener('popstate',function(e){var s=e.state||['index'];show(s[0],s[1])})}
var ff=$('#f');if(ff)ff.onsubmit=function(e){e.preventDefault();this.querySelector('.msg').textContent='시안이라 전송되지 않습니다.'}})();
