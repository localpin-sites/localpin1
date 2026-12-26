/* 홈페이지 상세 포트폴리오 (2026-12-26) */
(function(){
 const sec=document.getElementById('designs'),ps=sec&&sec.querySelector('.pzz-ps');if(!ps)return;
 const P=[...ps.children],T=[...sec.querySelectorAll('.pzz-tabs button')],still=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=()=>innerWidth>900;
 let now=-1;const tb=sec.querySelector('.pzz-tabs'),mark=i=>{if(i===now)return;now=i;T.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-current',i===j);});if(!wide())tb.scrollTo({left:T[i].offsetLeft-tb.clientWidth/2+T[i].offsetWidth/2,behavior:'smooth'});};
 // 업종 탭: PC는 그 판까지 내려가고, 휴대폰은 옆으로 넘어감
 const topOf=i=>{let y=ps.getBoundingClientRect().top+scrollY;for(let j=0;j<i;j++)y+=P[j].offsetHeight+26;return y-86;};
 T.forEach((b,i)=>b.onclick=()=>{const bh=still?'auto':'smooth';wide()?scrollTo({top:topOf(i),behavior:bh}):ps.scrollTo({left:P[i].offsetLeft-(ps.clientWidth-P[i].offsetWidth)/2,behavior:bh});});
 let q=0;const cur=()=>{q=0;if(wide()){let k=0;P.forEach((p,i)=>{if(scrollY+innerHeight*.35>=topOf(i))k=i;});mark(k);}else{const c=ps.scrollLeft+ps.clientWidth/2;let k=0,d=1e9;P.forEach((p,i)=>{const e=Math.abs(p.offsetLeft+p.offsetWidth/2-c);if(e<d){d=e;k=i;}});mark(k);}};
 const ask=()=>{if(!q)q=requestAnimationFrame(cur);};addEventListener('scroll',ask,{passive:true});ps.addEventListener('scroll',ask,{passive:true});
 // 큰 화면 속 홈페이지가 천천히 내려갔다 올라옴
 const roll=p=>{const im=p.querySelector('.pzz-scr img');if(p._a){p._a.cancel();p._a=null;}if(still||!im.hasAttribute('data-roll')||!im.naturalWidth||!p.classList.contains('see'))return;
  const d=im.offsetHeight-im.parentNode.clientHeight;if(d<20)return;p._a=im.animate([{transform:'none'},{transform:'none',offset:.06},{transform:`translateY(${-d}px)`,offset:.94},{transform:`translateY(${-d}px)`}],{duration:d*13+2500,direction:'alternate',iterations:Infinity,easing:'linear'});};
 P.forEach(p=>{const im=p.querySelector('.pzz-scr img'),ph=p.querySelector('.pzz-ph img'),st=p.querySelector('.pzz-s'),em=p.querySelector('.pzz-bar em'),go=p.querySelector('.pzz-go'),B=[...p.querySelectorAll('.pzz-th button')];
  im.addEventListener('load',()=>roll(p));
  B.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;B.forEach(x=>x.setAttribute('aria-pressed',x===b));const d=b.dataset,real=d.real==='1',ln=d.long==='1';st.classList.add('pzz-swap');
   setTimeout(()=>{if(p._a){p._a.cancel();p._a=null;}im.toggleAttribute('data-roll',ln);im.src=ln?`long-${d.k}.webp`:`gal-${d.k}-pc.webp`;ph.src=`gal-${d.k}-m.webp`;em.textContent=real?'실제 운영 중':'디자인 샘플 · 가상 업체';em.classList.toggle('on',real);
    go.hidden=!d.href;if(d.href){go.href=d.href;go.textContent=(real?'사이트 보기':'샘플 열어 보기')+' ↗';}
    const show=()=>st.classList.remove('pzz-swap');im.decode?im.decode().then(show,show):show();},still?0:220);});});
 const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('see',e.isIntersecting);if(e.target._a===undefined)e.target._a=null;if(e.target.classList.contains('pzz-p')){if(e.isIntersecting){e.target._a?e.target._a.play():roll(e.target);}else if(e.target._a)e.target._a.pause();}}),{threshold:.15});
 P.forEach(p=>io.observe(p));const mq=sec.querySelector('.pzz-mq');io.observe(mq);
 // 넓게 보여 주는 동안 오른쪽 구성 선택 패널은 잠깐 숨김
 new IntersectionObserver(es=>document.body.classList.toggle('pzz-in',es[0].isIntersecting),{rootMargin:'-45% 0px -45% 0px'}).observe(sec);
 cur();
})();
