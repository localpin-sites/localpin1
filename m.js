/* 휴대폰(600px 이하)에서 세로로 길게 쌓인 카드 묶음을 두 칸 격자나 옆으로 넘기기로 바꿉니다. 261214 */
(function () {
  if (!window.matchMedia('(max-width: 600px)').matches) return;
  var EXC = '.x-cr-body, form, .faq, details, nav, header, footer, table, svg, .hf-cmp, .rail, .m-hide, [data-m="keep"], .fm, .cart-bar, .chips';
  function kind(e) { return e.tagName; } // 261221: 추천 카드처럼 이름(class)이 하나만 달라도 같은 묶음으로 봄
  function run() {
    var all = document.querySelectorAll('main section *, body > section *');
    var picked = [];
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.closest(EXC)) continue;
      if (picked.some(function (p) { return p.contains(e); })) continue;
      var kids = Array.prototype.filter.call(e.children, function (k) { return k.offsetHeight > 30 && getComputedStyle(k).position !== 'absolute'; });
      if (kids.length < 3) continue;
      var k0 = kind(kids[0]);
      var same = kids.filter(function (k) { return kind(k) === k0; }).length;
      if (same < kids.length * 0.8 || same < 3) continue;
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
      else if (maxH > 150) {
        e.classList.add('m-sw'); picked.push(e);
        var hint = document.createElement('div'); hint.className = 'm-sw-hint';
        var dots = '<span class="m-sw-dots">' + kids.map(function (_, j) { return '<i' + (j ? '' : ' class="on"') + '></i>'; }).join('') + '</span>';
        hint.innerHTML = dots + '<span>옆으로 넘겨 보세요 · ' + kids.length + '개</span>';
        e.parentNode.insertBefore(hint, e.nextSibling);
        (function (box, h, n) {
          box.addEventListener('scroll', function () {
            var idx = Math.round(box.scrollLeft / (box.scrollWidth - box.clientWidth || 1) * (n - 1));
            var is = h.querySelectorAll('i'); for (var q = 0; q < is.length; q++) is[q].className = q === idx ? 'on' : '';
          }, { passive: true });
        })(e, hint, kids.length);
      }
    }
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
  function all() { run(); vk(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
