/* 로컬핀 마케팅 상품·가격 단일 기준 (2026-12-12 2차 리뉴얼 기준, 같은 날 월 관리·회원 요금 인하, 모두 부가세 별도)
   - HTML의 data-p="키" 요소는 이 값으로 다시 채워집니다. HTML에 적힌 글자는 JS가 꺼져 있을 때 보이는 같은 값입니다.
   - 가격을 바꿀 때는 이 파일을 고친 뒤 `node 가격점검.mjs`로 모든 페이지의 글자가 같은지 확인하세요. */
window.LP_PRICES = {
  // 처음 한 번: 브랜드 구축 (1회)
  placeBasic: { name: "플레이스 BASIC",              won: 49,   unit: "1회" },
  place:      { name: "플레이스 BRANDING",           won: 99,   unit: "1회" },
  blogBuild:  { name: "블로그 초기 구축",            won: 39,   unit: "1회" },
  home:       { name: "홈페이지 제작",               won: 149,  unit: "1회", from: true },
  // 홈페이지 4단 (2026-12-12 확정, 묶음 할인은 STANDARD·PREMIUM·MASTER만)
  homeLight:  { name: "홈페이지 LIGHT",              won: 99,   unit: "1회" },
  homeStd:    { name: "홈페이지 STANDARD",           won: 149,  unit: "1회" },
  homePremium:{ name: "홈페이지 PREMIUM",            won: 275,  unit: "1회" },
  homeMaster: { name: "홈페이지 MASTER",             won: 390,  unit: "1회" },
  searchAd:   { name: "검색광고 세팅",               won: 29,   unit: "1회" },
  searchAdd:  { name: "구축 패키지에 검색광고 세팅 추가", won: 24, unit: "1회", sum: 29 },
  // 구축 패키지 (sum = 따로 할 때 합계)
  placeBlog:  { name: "플레이스 BRANDING + 블로그",  won: 119,  unit: "1회", sum: 138 },
  placeAd:    { name: "플레이스 BRANDING + 검색광고", won: 115, unit: "1회", sum: 128 },
  searchAdPack: { name: "검색광고 세팅 + 3개월 운영", won: 49, unit: "1회", sum: 58.7 }, // 2026-12-21 대표님 확정: 세팅 29 + 운영 9.9×3 = 58.7 → 49
  webBasic:   { name: "홈페이지 + 플레이스 BASIC",   won: 179,  unit: "1회", from: true, sum: 198 },
  placeHome:  { name: "SIGNATURE (홈페이지 + 플레이스 BRANDING)", won: 199, unit: "1회", from: true, sum: 248 },
  allInOne:   { name: "ALL-IN-ONE (홈페이지 + 플레이스 BRANDING + 블로그)", won: 249, unit: "1회", from: true, sum: 287 },
  placeHomeAd: { name: "SIGNATURE PLUS (SIGNATURE + 검색광고 세팅)", won: 223, unit: "1회", from: true, sum: 277 },
  allInOneAd: { name: "ALL-IN-ONE PLUS (ALL-IN-ONE + 검색광고 세팅)", won: 273, unit: "1회", from: true, sum: 316 },
  allInOnePremium: { name: "ALL-IN-ONE PREMIUM (홈페이지 PREMIUM + 플레이스 BRANDING + 블로그 + 검색광고)", won: 375, unit: "1회", from: true, sum: 442 },
  allInOnePremiumAd: { name: "ALL-IN-ONE PREMIUM (검색광고 세팅 포함)", won: 375, unit: "1회", from: true, sum: 442 },
  allInOneMaster: { name: "ALL-IN-ONE MASTER (홈페이지 MASTER + 플레이스 BRANDING + 블로그 + 검색광고)", won: 469, unit: "1회", from: true, sum: 557 },
  // 기간 패키지 (2026-12-14): 구축 + 운영을 한 번에. sum = 지금 요금으로 따로 할 때 합계
  aioPremium6: { name: "ALL-IN-ONE PREMIUM 6개월 (PREMIUM 구축 + 6개월 운영)", won: 529, unit: "1회", from: true, sum: 668.5 },
  aioMaster12: { name: "ALL-IN-ONE MASTER 1년 (MASTER 구축 + 12개월 운영)", won: 790, unit: "1회", from: true, sum: 1038.2 }, // 4~12개월 블로그 글 월 6건(회원 6건 월 20.4만원 기준, 2026-12-14)
  localPremium: { name: "LOCAL PREMIUM (플레이스 BRANDING + 블로그 + 검색광고 + 글 4건·첫 달 관리)", won: 189, unit: "1회", sum: 216.9 },
  // 매달: 정기관리
  basic:      { name: "BASIC",   won: 12.9, unit: "월", minMonths: 1 },
  growth:     { name: "GROWTH",  won: 27.9, unit: "월", minMonths: 3 },
  premium:    { name: "PREMIUM", won: 54.9, unit: "월", minMonths: 3 },
  // 단품 월 관리·결합 (블로그 단품 = 콘텐츠 제작 중심, 2026-11-16 확정)
  homeCare:   { name: "홈페이지 유지관리", won: 4.3,  unit: "월", minMonths: 1 },
  searchAdCare: { name: "검색광고 운영",   won: 9.9,  unit: "월", minMonths: 1 },
  blog4:      { name: "블로그 월 4건",     won: 22,   unit: "월", minMonths: 3, step: 3 },
  blog8:      { name: "블로그 월 8건",     won: 34.9, unit: "월", minMonths: 3, step: 3 },
  blog12:     { name: "블로그 월 12건",    won: 49.9, unit: "월", minMonths: 3, step: 3 },
  // 블로그 글 회원 요금 (2026-12-12 확정): 4개월차부터만. 월 관리 3개월 이상 회원, 또는 블로그 단품 6개월 한 번에 결제 시 4~6개월째
  blogM4:     { name: "블로그 월 4건 · 회원",  won: 15.9, unit: "월" },
  blogM8:     { name: "블로그 월 8건 · 회원",  won: 24.9, unit: "월" },
  blogM12:    { name: "블로그 월 12건 · 회원", won: 34.9, unit: "월" },
  memberCap:  { name: "로컬핀 회원 기본 관리 (3개월 이후 4개월차부터, 플레이스 기본·홈페이지·블로그 관리)", won: 6.9, unit: "월", sum: 17.2 },
  growthHomeMember: { name: "GROWTH + 홈페이지 유지관리 · 로컬핀 회원 (4개월차부터, 글쓰기 별도)", won: 9.9, unit: "월" },
  growthHome: { name: "GROWTH + 홈페이지 유지관리", won: 29.9, unit: "월", minMonths: 3 }
};
/* 정가 (2026-12-14 대표님 지시: "원래 ○○만원 → 지금 ○○만원"). 단품·월 관리는 정가, 패키지 정가는 구성 상품 정가의 합.
   견적서·계약서에도 같은 정가와 할인을 적어 실제로 쓰는 요금으로 맞춥니다. 기간 패키지는 정가 대신 '따로 할 때 합계(sum)'를 보여 줍니다. */
window.LP_LIST = { placeBasic: 69, place: 139, blogBuild: 55, homeLight: 139, homeStd: 209, home: 209, homePremium: 389, homeMaster: 549, searchAd: 39,
  basic: 17.9, growth: 39.9, premium: 76.9, homeCare: 5.9, searchAdCare: 13.9, blog4: 29.9, blog8: 47.9, blog12: 69.9 };
(L => { const a = (...k) => Math.round(k.reduce((x, y) => x + L[y], 0) * 10) / 10;
  Object.assign(L, { placeBlog: a("place", "blogBuild"), placeAd: a("place", "searchAd"), webBasic: a("homeStd", "placeBasic"), placeHome: a("homeStd", "place"),
    allInOne: a("homeStd", "place", "blogBuild"), placeHomeAd: a("homeStd", "place", "searchAd"), allInOneAd: a("homeStd", "place", "blogBuild", "searchAd"),
    allInOnePremium: a("homePremium", "place", "blogBuild", "searchAd"), allInOnePremiumAd: a("homePremium", "place", "blogBuild", "searchAd"),
    allInOneMaster: a("homeMaster", "place", "blogBuild", "searchAd"), localPremium: Math.round((a("place", "blogBuild", "searchAd") + 70) * 10) / 10, growthHome: a("growth", "homeCare"), searchAdPack: Math.round((L.searchAd + L.searchAdCare * 3) * 10) / 10 });
})(window.LP_LIST);
window.lpOff = (was, now) => Math.round((1 - now / was) * 100);
window.LP_FREE = { placeBasicMonths: 1, placeMonths: 3, homeMonths: 1 };
window.lpWon = k => { const p = window.LP_PRICES[k]; return p.won + "만원" + (p.from ? "부터" : ""); };
window.lpSum = k => { const p = window.LP_PRICES[k]; return p.sum + "만원" + (p.from ? "부터" : ""); };
window.lpSave = k => { const p = window.LP_PRICES[k]; return Number((p.sum - p.won).toFixed(1)) + "만원"; };
document.querySelectorAll("[data-p]").forEach(el => { if (window.LP_PRICES[el.dataset.p]) el.textContent = window.lpWon(el.dataset.p); });
document.querySelectorAll("[data-p]").forEach(el => {
  const k = el.dataset.p, p = window.LP_PRICES[k]; if (!p || el.dataset.noList !== undefined || el.closest("[data-no-list]")) return;
  const was = window.LP_LIST[k] || (p.sum && !window.LP_LIST[k] && /^aio/.test(k) ? p.sum : 0); if (!was || was <= p.won) return;
  const box = el.closest(".offer-price,.ap-price,.pc-price,.sa-price,.xs-price,.core-growth-price,.lp-price,td,th"); if (!box || box.textContent.trim().length > 34 || box.querySelector(".lp-was")) return;
  const tag = el.closest("td,th") ? "lp-was lp-was-s" : "lp-was";
  el.insertAdjacentHTML("beforebegin", `<s class="${tag}" title="${/^aio/.test(k) ? "따로 할 때 합계" : "정가"}">${was}만원</s>`);
  el.insertAdjacentHTML("afterend", `<em class="lp-off">${window.lpOff(was, p.won)}%↓</em>`);
});
document.querySelectorAll("[data-sum]").forEach(el => { if (window.LP_PRICES[el.dataset.sum]?.sum) el.textContent = window.lpSum(el.dataset.sum); });
document.querySelectorAll("[data-save]").forEach(el => { if (window.LP_PRICES[el.dataset.save]?.sum) el.textContent = window.lpSave(el.dataset.save); });

/* 상품별 가치 환산 (2026-11-19 대표님 지시: "우리 가치는 이만큼인데, 이 가격에 해 드린다")
   - 각 작업을 따로 맡길 때의 가치를 로컬핀 기준으로 환산한 금액(원). '정가·원래 가격·할인'이라는 말은 쓰지 않습니다.
   - [data-value="키"] → "총 ○○원 상당의 가치" 한 줄, [data-value-stack="키"] → 항목별 "○○원 상당" 목록 + 합계 + 로컬핀 가격 */
window.LP_VALUE = {
  placeBasic: [["info", "운영시간·가격·위치 등 기본 정보 정비", 200000], ["doc", "기본 소개글 작성", 200000], ["img", "플레이스 이미지 2종 직접 제작", 160000], ["search", "기본 온라인 상태 진단", 100000], ["cal", "구축 후 1개월 기본 점검", 100000]],
  place: [["search", "AI 활용 지역·경쟁 환경 분석", 500000], ["chart", "그 지역 동종 업체 정보 비교", 200000], ["chat", "전문성·차별화 메시지 설계", 300000], ["doc", "소개글·서비스 정보 정비", 200000], ["img", "플레이스 이미지 5종 직접 제작", 400000], ["star", "로고 정리 또는 기본형 로고 1종", 500000], ["search", "플레이스 검색 최적화(SEO·GEO) · 키워드·업종·소개글 구조", 200000], ["cal", "구축 후 1개월 기본 점검", 100000]],
  blogBuild: [["pen", "블로그 프로필·배너·메뉴 버튼 세팅", 300000], ["list", "카테고리 구성", 100000], ["search", "고객 질문·키워드 기획", 200000], ["search", "검색 최적화(SEO·GEO) · 제목·소제목·키워드 구조", 200000], ["doc", "초기 콘텐츠 2건 작성", 200000]],
  home: [["search", "AI 지역 검색·경쟁 홈페이지 분석", 300000], ["chat", "브랜드 메시지·신뢰 중심 기획", 500000], ["web", "반응형 원페이지 디자인·제작 (최대 8개 구간)", 1500000], ["info", "모바일 점검·상담 버튼 연결·검색엔진 설정", 300000], ["search", "검색 최적화(SEO·GEO) · 검색 등록·제목·설명·AI 검색용 질문·답변", 800000], ["pen", "공개 전 통합 수정 3회", 200000], ["cal", "납품 후 1개월 보완", 200000]],
  basic: [["info", "플레이스 정보 점검 월 1회", 100000], ["doc", "플레이스 소식 월 1건", 100000], ["list", "간단한 관리 보고", 50000], ["search", "최초 기본 키워드 점검", 50000]],
  growth: [["info", "플레이스 정보 점검 월 2회·소식 월 2건", 200000], ["pen", "블로그 콘텐츠 월 4건 (주 1편)", 400000], ["search", "검색광고 운영·AI 키워드 분석 (광고 계정이 있을 때)", 400000], ["chat", "상담 연결 점검·개선 제안 월 1건", 100000], ["chart", "월간 2쪽 PDF 브랜드 브리핑", 150000]],
  premium: [["info", "플레이스 정보 점검 월 4회·소식 월 4건", 400000], ["pen", "블로그 콘텐츠 월 6건", 600000], ["search", "검색광고 운영 (광고 계정이 있을 때)", 300000], ["img", "브랜드 이미지 월 2건", 200000], ["chat", "상담 연결 점검·개선 제안 월 2건", 150000], ["search", "AI 활용 키워드 분석 월 1회", 100000], ["chart", "분기 경쟁업체 분석·전략 점검", 200000], ["list", "월간 PDF 브랜드 브리핑", 150000]]
};
window.LP_VALUE.blog4 = [["pen", "블로그 글 월 4건 주제·원고·발행", 400000], ["img", "글마다 본문 이미지 제작", 80000], ["info", "블로그 기본 상태 확인", 50000], ["chart", "방문자·검색어 월간 요약", 50000]];
window.LP_VALUE.blog8 = [["pen", "블로그 글 월 8건 주제·원고·발행", 800000], ["img", "글마다 본문 이미지 제작", 160000], ["info", "블로그 기본 상태 확인", 50000], ["chart", "방문자·검색어 월간 요약", 50000]];
window.LP_VALUE.blog12 = [["pen", "블로그 글 월 12건 주제·원고·발행", 1200000], ["img", "글마다 본문 이미지 제작", 240000], ["info", "블로그 기본 상태 확인", 50000], ["chart", "방문자·검색어 월간 요약", 50000]];
window.LP_VALUE.searchAd = [["search", "AI 활용 지역+업종 키워드 조사·검색량 표", 200000], ["list", "캠페인·광고그룹 구조 설계", 150000], ["pen", "광고 문구·확장 소재 작성 (과장·보장 표현 검토)", 200000], ["info", "노출 지역·시간·매체·제외 키워드 설정", 100000], ["chat", "전화·신청 집계(전환 추적) 연결", 150000], ["chart", "시작 2주 뒤 성과 보고 입찰가 조정 1회", 100000]];
window.LP_VALUE.searchAdCare = [["chart", "주 1회 입찰가·키워드 점검", 120000], ["search", "돈 새는 검색어·안 쓰는 키워드 정리", 60000], ["pen", "개강·예약 일정이 바뀌면 문구 갱신", 50000], ["list", "월 성과 한 장 보고 (전화·신청 수 포함)", 70000]];
window.LP_VALUE.homeLight = [["web", "반응형 원페이지 디자인·제작 (5개 구간)", 800000], ["doc", "주신 자료를 다듬어 글 정리", 200000], ["info", "모바일 점검·상담 버튼 연결", 200000], ["search", "기본 검색 최적화(SEO·GEO) · 검색 등록·제목·설명", 100000], ["pen", "공개 전 수정 3회", 100000], ["cal", "납품 후 2주 보완", 100000]];
window.LP_VALUE.homeStd = [["web", "STANDARD 범위 전체 (기획·글·디자인·검색 최적화 SEO·GEO 포함)", "home"]];
window.LP_VALUE.homePremium = [["web", "STANDARD 범위 전체 (기획·글·디자인·검색 최적화 SEO·GEO 포함)", "home"], ["web", "서브 4페이지 디자인·제작", 1200000], ["search", "검색 최적화(SEO·GEO) 서브 페이지까지 확장 · 과정·서비스별 검색 정보", 400000], ["img", "첫 화면 시안 2종", 300000], ["star", "로고 기본형 1종", 500000], ["doc", "후기·소식 페이지", 200000], ["cal", "수정 2회 추가 · 무상 보완 3개월로 연장", 200000]];
window.LP_VALUE.homeMaster = [["web", "PREMIUM 범위 전체 (서브 페이지 SEO·GEO 포함)", "homePremium"], ["web", "서브 페이지 추가 (최대 8페이지, 페이지마다 SEO·GEO 설정)", 1500000], ["img", "첫 화면 시안 1종 추가 (총 3종)", 200000], ["chat", "대표 인터뷰 60분과 전체 글 작성", 600000], ["star", "브랜드 키트 (로고 세트·색·글꼴 안내·명함 디자인)", 800000], ["img", "업장 사진 전체 보정·촬영 안내서", 400000], ["cal", "수정 2회 추가 · 무상 보완 6개월로 연장", 300000]];
window.LP_VALUE.searchAdPack = [["search", "검색광고 세팅 전체", "searchAd"], ["chart", "검색광고 운영 3개월 (매주 점검·월 보고)", 900000]];
window.LP_VALUE.placeAd = [["star", "플레이스 BRANDING 전체", "place"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.LP_VALUE.placeBlog = [["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"]];
window.LP_VALUE.webBasic = [["web", "홈페이지 제작 전체", "home"], ["info", "플레이스 BASIC 전체", "placeBasic"]];
window.LP_VALUE.placeHome = [["web", "홈페이지 제작 전체", "home"], ["star", "플레이스 BRANDING 전체", "place"]];
window.LP_VALUE.allInOne = [["web", "홈페이지 제작 전체", "home"], ["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"]];
window.LP_VALUE.allInOnePremium = [["web", "홈페이지 PREMIUM 전체", "homePremium"], ["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.LP_VALUE.allInOnePremiumAd = [["web", "홈페이지 PREMIUM 전체", "homePremium"], ["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.LP_VALUE.allInOneMaster = [["web", "홈페이지 MASTER 전체", "homeMaster"], ["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.LP_VALUE.placeHomeAd = [["web", "홈페이지 제작 전체", "home"], ["star", "플레이스 BRANDING 전체", "place"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.LP_VALUE.allInOneAd = [["web", "홈페이지 제작 전체", "home"], ["star", "플레이스 BRANDING 전체", "place"], ["pen", "블로그 초기 구축 전체", "blogBuild"], ["search", "검색광고 세팅 전체", "searchAd"]];
window.lpValueItems = k => (window.LP_VALUE[k] || []).map(([ic, name, v]) => [ic, name, typeof v === "string" ? window.lpValueItems(v).reduce((s, x) => s + x[2], 0) : v]);
window.lpValueTotal = k => window.lpValueItems(k).reduce((s, x) => s + x[2], 0);
(() => {
  const won = n => n.toLocaleString("ko-KR") + "원";
  const monthly = k => window.LP_PRICES[k].unit === "월";
  const I = { search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>', chart: '<path d="M5 20V11M12 20V5M19 20v-6"/>', chat: '<path d="M5 6h14v9H10l-4 3v-3H5z"/>', doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M10 12h5M10 16h5"/>', img: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 5-5 4 4 2-2 3 3"/>', star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', info: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8v.1"/>', pen: '<path d="M5 19l1-4L16 5l3 3L9 18z"/>', list: '<path d="M9 7h10M9 12h10M9 17h10M5 7h.1M5 12h.1M5 17h.1"/>', web: '<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M3 9h18M9 21h6"/>' };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k] || I.info}</svg>`;
  document.querySelectorAll("[data-value]").forEach(el => {
    const k = el.dataset.value; if (!window.LP_VALUE[k]) return;
    el.innerHTML = `${el.dataset.valueLabel ? el.dataset.valueLabel + " " : ""}${monthly(k) ? "매달 " : "총 "}<b>${won(window.lpValueTotal(k))}</b> 상당의 가치`;
  });
  // 패키지(SIGNATURE·ALL-IN-ONE 등): 채널별로 접었다 펴는 묶음 + 합계 + 로컬핀 가격
  document.querySelectorAll("[data-value-pack]").forEach(el => {
    const k = el.dataset.valuePack; if (!window.LP_VALUE[k]) return;
    const name = el.dataset.name || window.LP_PRICES[k].name;
    const groups = window.LP_VALUE[k].map(([ic, label, ref]) => {
      const items = window.lpValueItems(ref), sub = window.lpValueTotal(ref);
      return `<details class="vk-grp"><summary><i class="vk-ic">${svg(ic)}</i><span class="vk-gname">${window.LP_PRICES[ref].name}<small>${items.length}개 항목 · 눌러서 보기</small></span><b>${won(sub)}<em class="vk-sang"> 상당</em></b></summary><ul class="vk-sub">${items.map(([, n, v]) => `<li><span>${n}</span><b>${won(v)}</b></li>`).join("")}</ul></details>`;
    }).join("");
    el.innerHTML = `<p class="vk-kicker">${name}에 들어 있는 것</p>${groups}
<div class="vk-sum"><span>모두 합치면</span><b>${won(window.lpValueTotal(k))} 상당</b></div>
<div class="vk-price"><span>로컬핀에서는</span><b>${window.lpWon(k)}</b><small>1회 · 부가세 별도</small></div>`;
  });
  window.lpRenderStack = el => {
    const k = el.dataset.valueStack; if (!window.LP_VALUE[k]) return;
    const p = window.LP_PRICES[k], m = monthly(k), name = el.dataset.name || p.name;
    el.innerHTML = `<p class="vk-kicker">${name}${m ? " 한 달" : ""}에 들어 있는 것</p>
<ul class="vk-list">${window.lpValueItems(k).map(([ic, n, v]) => `<li><i class="vk-ic">${svg(ic)}</i><span class="vk-name">${n}<b>${won(v)} 상당</b></span></li>`).join("")}</ul>
<div class="vk-sum"><span>모두 합치면</span><b>${m ? "월 " : ""}${won(window.lpValueTotal(k))} 상당</b></div>
<div class="vk-price"><span>로컬핀에서는</span><b>${m ? "월 " : ""}${window.lpWon(k)}</b><small>${m ? (p.minMonths > 1 ? "최소 " + p.minMonths + "개월 · " : "") : "1회 · "}부가세 별도</small></div>
<p class="vk-note">'상당' 금액은 각 작업을 따로 맡길 때의 가치를 로컬핀 기준으로 환산한 것입니다.</p>`;
  };
  document.querySelectorAll("[data-value-stack]").forEach(window.lpRenderStack);
})();
