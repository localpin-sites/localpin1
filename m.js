/* 휴대폰(600px 이하)에서 세로로 길게 쌓인 카드 묶음을 두 칸 격자나 옆으로 넘기기로 바꿉니다. 261214 */
(function () {
  if (!window.matchMedia('(max-width: 600px)').matches) return;
  var EXC = '.pcx, .hf-tiers, .x-cr, form, .faq, details, nav, header, footer, table, svg, .hf-cmp, .rail, .m-hide, [data-m="keep"], .fm, .cart-bar, .chips';
  // 261222: 이름(class) 첫 단어로 같은 카드인지 봄. 추천·강조 표시(hot 등)만 다른 카드는 같은 묶음으로
  var MOD = /^(hot|on|active|best|rv|rv-in|in|rise|pick|feat|featured|rec|is-.*)$/;
  // 같은 카드 묶음인지: 태그가 모두 같고, 서로 다른 이름이 둘 이상이면(머리·본문·꼬리 같은 한 상자의 칸) 아님. 강조 카드 한 장만 이름이 다른 건 괜찮음
  function sameCards(kids) {
    if (kids.length < 3) return false;
    var t = kids[0].tagName; if (!kids.every(function (k) { return k.tagName === t; })) return false;
    var cnt = {}; kids.forEach(function (k) { var c = kind(k); cnt[c] = (cnt[c] || 0) + 1; });
    var names = Object.keys(cnt); if (names.length === 1) return true;
    var named = names.filter(function (n) { return !/\.$/.test(n); });
    if (named.length <= 1) return true;
    var top = Math.max.apply(null, names.map(function (n) { return cnt[n]; }));
    return top >= kids.length * 0.8;
  }
  function kind(e) { var c = (e.className && e.className.baseVal === undefined ? e.className : '').split(/\s+/).filter(function (x) { return x && !MOD.test(x); }); return e.tagName + '.' + (c[0] || ''); }
  function run() {
    var all = document.querySelectorAll('main section *, body > section *');
    var picked = [];
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.closest(EXC)) continue;
      if (picked.some(function (p) { return p.contains(e); })) continue;
      var kids = Array.prototype.filter.call(e.children, function (k) { return k.offsetHeight > 30 && getComputedStyle(k).position !== 'absolute'; });
      if (kids.length < 3) continue;
      if (!sameCards(kids)) continue;
      // 세로로 쌓여 있는지 (모두 같은 왼쪽, 거의 전체 폭)
      var r0 = kids[0].getBoundingClientRect(), cw = e.getBoundingClientRect().width;
      var stacked = kids.every(function (k) { var r = k.getBoundingClientRect(); return Math.abs(r.left - r0.left) < 4 && r.width > cw * 0.8; });
      if (!stacked) continue;
      var cs0 = getComputedStyle(kids[0]);
      var card = cs0.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(cs0.borderTopWidth) > 0 || parseFloat(cs0.borderLeftWidth) > 0 || cs0.boxShadow !== 'none';
      if (!card) continue;
      var maxH = Math.max.apply(null, kids.map(function (k) { return k.offsetHeight; }));
      var maxT = Math.max.apply(null, kids.map(function (k) { return (k.textContent || '').trim().length; }));
      var total = kids.reduce(function (a, k) { return a + k.offsetHeight; }, 0);
      if (total < 360) continue;
      if (maxH <= 190 && maxT <= 70 && kids[0].tagName !== 'LI') { e.classList.add('m-g2'); picked.push(e); }
      else if (maxH > 150) { sw(e, kids); picked.push(e); }
    }
  }
  function sw(e, kids) {
    if (e.classList.contains('m-sw')) return;
    e.classList.add('m-sw');
        var hint = document.createElement('div'); hint.className = 'm-sw-hint';
        var dots = '<span class="m-sw-dots">' + kids.map(function (_, j) { return '<i' + (j ? '' : ' class="on"') + '></i>'; }).join('') + '</span>';
        hint.innerHTML = dots + '<span>옆으로 넘겨 보세요 · ' + kids.length + '개</span>';
        var at = e.tagName === 'TBODY' ? e.closest('table') : e; at.parentNode.insertBefore(hint, at.nextSibling);
        (function (box, h, n) {
          box.addEventListener('scroll', function () {
            var idx = Math.round(box.scrollLeft / (box.scrollWidth - box.clientWidth || 1) * (n - 1));
            var is = h.querySelectorAll('i'); for (var q = 0; q < is.length; q++) is[q].className = q === idx ? 'on' : '';
          }, { passive: true });
        })(e, hint, kids.length);
  }
  // 261221: 꼭 넘기기로 보여 줄 묶음(data-m="sw")과, 휴대폰에서 줄마다 카드가 되는 표(3줄 이상)
  function forced() {
    document.querySelectorAll('[data-m="sw"]').forEach(function (e) {
      var kids = Array.prototype.filter.call(e.children, function (k) { return getComputedStyle(k).position !== 'absolute' && getComputedStyle(k).display !== 'none'; });
      if (kids.length >= 3) sw(e, kids);
    });
    document.querySelectorAll('main tbody, body > section tbody').forEach(function (b) {
      if (b.closest('[data-m="keep"]') || !b.offsetParent && !b.closest('details')) return;
      var rows = Array.prototype.slice.call(b.rows);
      if (rows.length < 3 || getComputedStyle(rows[0]).display !== 'block') return;
      b.classList.add('m-tsw'); sw(b, rows);
    });
  }
  function vk() {
    // 항목별 가치 목록은 접어 두고 합계·가격만 먼저 보여 줌
    document.querySelectorAll('.vk').forEach(function (v) {
      var list = v.querySelector('.vk-list'); if (!list || v.querySelector('.m-vk-btn')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'm-vk-btn';
      var n = list.children.length; b.textContent = '항목별 가치 ' + n + '가지 보기 ▾';
      b.addEventListener('click', function () { var o = v.classList.toggle('m-open'); b.textContent = o ? '접기 ▴' : '항목별 가치 ' + n + '가지 보기 ▾'; });
      list.parentNode.insertBefore(b, list);
    });
  }
  function all() { forced(); run(); vk(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
/* 휴대폰 메뉴: 지금 페이지가 보이게 */
(function(){const n=document.querySelector('header .svc-nav'),a=n&&n.querySelector('[aria-current]');if(a&&innerWidth<=600)n.scrollLeft=a.offsetLeft-n.offsetLeft-n.clientWidth/2+a.offsetWidth/2;})();

/* 261227 아래 고정 버튼: 내려 볼 때는 비켜나고, 살짝 올리면 다시 나옴 */
(function(){if(!matchMedia('(max-width:700px)').matches)return;var Q='.x-mbar,.mbar,.dock,.lpc',B=document.querySelectorAll('.x-mbar,.mbar,.dock');var y=scrollY,s=0,q=0;
 function set(h){document.querySelectorAll(Q).forEach(function(b){b.classList.toggle('m-off',h);});}
 addEventListener('scroll',function(){if(q)return;q=requestAnimationFrame(function(){q=0;var n=Math.max(0,scrollY),d=n-y;y=n;if(!d)return;if(d<0&&Date.now()-(window.lpHold||0)<200)return;s=(d>0)===(s>0)?s+d:d;if(n<200||n+innerHeight>document.documentElement.scrollHeight-60)set(false);else if(s>24)set(true);else if(s<-24)set(false);});},{passive:true});
 document.addEventListener('lpcart',function(){set(false);});
 B.forEach(function(b){b.addEventListener('focusin',function(){set(false);});});
})();
