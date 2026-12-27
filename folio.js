/* 홈페이지 상세 포트폴리오 (2026-12-26) */
(function(){
 const sec=document.getElementById('designs'),ps=sec&&sec.querySelector('.pzz-ps');if(!ps)return;
 const P=[...ps.children],T=[...sec.querySelectorAll('.pzz-tabs button')],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=()=>innerWidth>900;
 let now=-1;const tb=sec.querySelector('.pzz-tabs'),mark=i=>{if(i===now)return;now=i;T.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-current',i===j);});if(!wide())tb.scrollTo({left:T[i].offsetLeft-tb.clientWidth/2+T[i].offsetWidth/2,behavior:'smooth'});};
 // 업종 탭: PC는 그 판까지 내려가고, 휴대폰은 옆으로 넘어감
 const topOf=i=>{let y=ps.getBoundingClientRect().top+scrollY;for(let j=0;j<i;j++)y+=P[j].offsetHeight+26;return y-86;};
 T.forEach((b,i)=>b.onclick=()=>{const bh=still?'auto':'smooth';wide()?scrollTo({top:topOf(i),behavior:bh}):ps.scrollTo({left:P[i].offsetLeft-(ps.clientWidth-P[i].offsetWidth)/2,behavior:bh});});
 // 큰 화면 속 홈페이지: 지금 보는 판만 첫 화면부터 바로 내려감. 다른 판으로 넘어가면 첫 화면으로 되감음
 let act=null;const im0=p=>p.querySelector('.pzz-scr img');
 const roll=p=>{const im=im0(p);if(p._a){p._a.cancel();p._a=null;}if(still||p!==act||!im.hasAttribute('data-roll')||!im.naturalWidth)return;
  const d=im.offsetHeight-im.closest('.pzz-scr').clientHeight;if(d<20)return;const u=d*(wide()?11:13.75)+1300,h=100/u,g=1200/u;p._a=im.animate([{transform:'none'},{transform:'none',offset:h},{transform:`translateY(${-d}px)`,offset:1-g},{transform:`translateY(${-d}px)`}],{duration:u,direction:'alternate',iterations:Infinity,easing:'linear'});};
 const back=p=>{const im=im0(p);if(!p._a)return;const t=getComputedStyle(im).transform;p._a.cancel();p._a=null;if(t!=='none')im.animate([{transform:t},{transform:'none'}],{duration:500,easing:'ease-out'});};
 // 화면이 절반쯤 보이면 시작, 가려지거나 벗어나면 첫 화면으로 되감음 (큰 모니터에서 두 판이 함께 보이면 한 판만: 내려갈 때는 50px만 내려도 다음 판, 올라갈 때는 가운데에 가까운 판)
 const see=i=>{const r=P[i].querySelector('.pzz-scr').getBoundingClientRect(),nx=wide()&&P[i+1]?P[i+1].getBoundingClientRect().top:1e9;return(Math.min(r.bottom,innerHeight,nx)-Math.max(r.top,70))/r.height;};
 let ly=0;
 const play=k=>{const V=P.map((p,i)=>wide()||i===k?see(i):0);let n=null,d=1e9;const up=scrollY<ly;ly=scrollY;
  P.forEach((p,i)=>{if(V[i]<.45)return;if(wide()&&!up){if(!n||scrollY>=topOf(i-1)+50)n=p;return;}const r=p.getBoundingClientRect(),e=Math.abs((r.top+r.bottom-innerHeight)/2);if(e<d){d=e;n=p;}});
  if(!n&&act&&V[P.indexOf(act)]>=.3||n===act)return;const o=act;act=n;if(o)back(o);if(n)roll(n);};
 let q=0;const cur=()=>{q=0;let k=0;if(wide())P.forEach((p,i)=>{if(scrollY+innerHeight*.35>=topOf(i))k=i;});else{const c=ps.scrollLeft+ps.clientWidth/2;let d=1e9;P.forEach((p,i)=>{const e=Math.abs(p.offsetLeft+p.offsetWidth/2-c);if(e<d){d=e;k=i;}});}mark(k);play(k);};
 const ask=()=>{if(!q)q=requestAnimationFrame(cur);};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ps.addEventListener('scroll',ask,{passive:true});
 P.forEach(p=>{const im=p.querySelector('.pzz-scr img'),ph=p.querySelector('.pzz-ph img'),st=p.querySelector('.pzz-s'),em=p.querySelector('.pzz-bar em'),go=p.querySelector('.pzz-go'),B=[...p.querySelectorAll('.pzz-th button')];
  const sr=p.querySelector('.pzz-scr'),so=sr.querySelector('source');im.addEventListener('load',()=>{const go=()=>roll(p);im.decode?im.decode().then(go,go):go();});
  B.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;B.forEach(x=>x.setAttribute('aria-pressed',x===b));const d=b.dataset,real=d.real==='1',ln=d.long==='1';st.classList.add('pzz-swap');
   setTimeout(()=>{if(p._a){p._a.cancel();p._a=null;}im.toggleAttribute('data-roll',ln);sr.style.backgroundImage=ln?`url(top-${d.k}.webp)`:'none';im.loading='eager';so.srcset=ln?`long-${d.k}-s.webp`:`gal-${d.k}-pc.webp`;im.src=ln?`long-${d.k}.webp?v=3`:`gal-${d.k}-pc.webp`;ph.src=`gal-${d.k}-m.webp`;em.textContent=real?'실제 운영 중':'디자인 샘플 · 가상 업체';em.classList.toggle('on',real);
    go.hidden=!d.href;if(d.href){go.href=d.href;go.textContent=(real?'사이트 보기':'샘플 열어 보기')+' ↗';}
    const show=()=>st.classList.remove('pzz-swap');im.decode?im.decode().then(show,show):show();},still?0:220);});});
 const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('see',e.isIntersecting);}),{threshold:.15});
 P.forEach(p=>io.observe(p));
 // 긴 그림은 이 구간에 닿기 전에(화면 두세 개 앞에서) 첫 판부터 한 장씩 미리 받음
 const pre=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;pre.disconnect();let i=0;const nx=()=>{if(i)P[i-1].querySelectorAll('.pzz-th img,.pzz-ph img,.pzz-col.a img').forEach(x=>x.loading='eager');const p=P[i++];if(!p)return;const im=im0(p);im.fetchPriority='high';im.loading='eager';if(im.complete&&im.naturalWidth)return nx();im.addEventListener('load',nx,{once:true});im.addEventListener('error',nx,{once:true});};nx();},{rootMargin:'2400px 0px'});pre.observe(sec);
 // 다른 업종: 화살표는 보이는 만큼(PC 3장)씩, 휴대폰은 손가락으로
 const sl=sec.querySelector('.pzz-sl'),bar=sec.querySelector('.pzz-pg i'),AB=[...sec.querySelectorAll('.pzz-ar button')];
 const upd=()=>{const M=sl.scrollWidth-sl.clientWidth,w=sl.clientWidth/sl.scrollWidth,r=M>0?sl.scrollLeft/M:0;bar.style.width=w*100+'%';bar.style.transform=`translateX(${r*(1/w-1)*100}%)`;AB[0].disabled=sl.scrollLeft<4;AB[1].disabled=sl.scrollLeft>M-4;};
 AB.forEach((b,i)=>b.onclick=()=>sl.scrollBy({left:(i?1:-1)*(sl.clientWidth+22),behavior:still?'auto':'smooth'}));sl.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
 // 넓게 보여 주는 동안 오른쪽 구성 선택 패널은 잠깐 숨김
 new IntersectionObserver(es=>document.body.classList.toggle('pzz-in',es[0].isIntersecting),{rootMargin:'-45% 0px -45% 0px'}).observe(sec);
 cur();
})();
