/* 세션 103-C-1 — 상단 바 공용 부품: <script src="…/assets/topbar.js" data-page="owner|parent|help|get"></script> 자리에 바를 넣는다(모양 = assets/topbar.css).
 * 링크 주소는 이 파일 주소에서 거꾸로 셈 → 공개 사이트(/ · /parent · /get)든 숨김 폴더(/p-…/)든 그 안에서 돈다.
 * owner = 원장 페이지가 장면마다 .lt(밝음) · 탭 .cur 를 직접 바꿈 · 그 밖 = body.dark(어두운 장) 따라 .lt · 지금 페이지 탭 .cur. */
(function () {
  var s = document.currentScript; if (!s) return;
  var page = s.getAttribute('data-page') || '';
  var base = new URL('..', s.src).pathname;  // …/assets/topbar.js → …/
  var svg = '<svg width="30" height="30" viewBox="0 80 1024 1024" aria-hidden="true"><defs><clipPath id="chtb"><path d="M352 330 C340 480 306 620 196 742 L828 742 C718 620 684 480 672 330 A172 172 0 0 0 352 330 Z"/><path d="M150 742 H874 a24 24 0 0 1 24 24 v42 a24 24 0 0 1 -24 24 H150 a24 24 0 0 1 -24 -24 v-42 a24 24 0 0 1 24 -24 Z"/><circle cx="512" cy="876" r="88"/></clipPath></defs><rect x="0" y="80" width="1024" height="1024" rx="230" fill="#1d1d76"/><g clip-path="url(#chtb)"><rect x="0" y="80" width="1024" height="1200" fill="#ffffff"/><polygon points="0,287 1024,1021 1024,1200 0,1200" fill="#d6d6e6"/></g></svg>';
  var tabs = [['', '원장님께'], ['parent', '학부모님께'], ['help/', '기능 안내', 'help'], ['get', '다운로드']];  // [주소, 글자, data-page(없으면 주소)] · 기능 안내 = /help/(앱 세션 165 · 167 이름)
  var cur = page === 'owner' ? null : page;
  var h = '<div class="tbar' + (page === 'owner' ? '' : ' lt') + '" id="tbar"><div class="tb-in"><a href="' + base + '" class="tb-home" aria-label="인벨 처음으로">' + svg +
    '<span class="tb-name">인벨</span></a><nav class="tabs" aria-label="페이지">';
  tabs.forEach(function (t) {
    var on = cur !== null && (t[2] || t[0]) === cur;
    var dl = t[0] === 'get';
    var label = dl ? '<span class="dl-tx" data-t="' + t[1] + '">' + t[1] + '</span>' : t[1];  // 103-C-6 — 글자만(↓ 뺌)
    var cls = (on ? 'cur' : '') + (dl ? (on ? ' ' : '') + 'dl-tab' : '');
    h += '<a href="' + base + t[0] + '" data-r="' + t[0] + '"' + (cls ? ' class="' + cls + '"' : '') + (on ? ' aria-current="page"' : '') + '>' + label + '</a>';
  });
  h += '</nav></div></div>';
  s.insertAdjacentHTML('beforebegin', h);
  // 103-C-6 — PC(1024 이상) 기둥 맞추기: 로고 왼쪽 선 · 「다운로드」 글자 오른쪽 선 = 그 페이지 내용 기둥(l · r = 화면 x) · null = 풀기
  // 11-29 — 기둥이 하나라 페이지마다 로고를 옮기던 장치는 없앰(옛 부르는 곳이 깨지지 않게 빈 함수만 남김)
  window.__barCol = function () {};
  // 103-C-5 — 위 탭 「다운로드」 빛(45° 사선 · 글자 폭 40% · 1.2초) · 뜬 뒤 1.5초에 한 번, 그 뒤 7초마다 · /get(지금 여기)과 「동작 줄이기」에서는 없음
  var dlt = document.querySelector('#tbar .dl-tab');
  if (dlt && page !== 'get' && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var run = function () { dlt.classList.remove('shine'); void dlt.offsetWidth; dlt.classList.add('shine'); setTimeout(function () { dlt.classList.remove('shine'); }, 1300); };
    setTimeout(function () { run(); setInterval(run, 7000); }, 1500);
  }
  // 11-29 — 맨 아래 사이트맵(모든 페이지 같은 한 벌) · 원장님께 · 학부모님께는 2차에서 마지막 장 아래에 붙임
  if (page !== 'owner' && page !== 'parent') {
    var SM = [
      ['소개', null, [['', '원장님께'], ['parent', '학부모님께']]],
      ['사용하기', null, [['get', '다운로드'], ['help/', '기능 안내']]],
      ['인벨', null, [['news/', '인벨 소식'], ['mailto:help@inbell.co.kr', '문의하기']]],
      ['약관', 'terms/all/', [['terms/', '이용약관'], ['privacy.html', '개인정보처리방침'], ['terms/tuition.html', '원비 서비스 이용약관'], ['terms/history/', '지난 약관'], ['delete-account.html', '계정 삭제']]]
    ];
    var norm = function (p) { return p.replace(/index\.html$/, '').replace(/\/$/, ''); };
    var here = norm(location.pathname.slice(base.length - 1));
    if (here.indexOf('/help') === 0) here = '/help';
    if (here === '/terms/v3.html') here = '/terms/history';
    var fh = '<div class="sfoot" role="contentinfo"><div class="sf-in"><div class="sf-grid">';
    SM.forEach(function (g) {
      fh += '<div class="sf-g">' + (g[1] ? '<a class="sf-h" href="' + base + g[1] + '">' + g[0] + '</a>' : '<p class="sf-h">' + g[0] + '</p>');
      g[2].forEach(function (l) {
        var mail = l[0].indexOf('mailto:') === 0;
        var on = !mail && norm('/' + l[0]) === here;
        fh += '<a href="' + (mail ? l[0] : base + l[0]) + '"' + (on ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
      });
      fh += '</div>';
    });
    fh += '</div><div class="sf-co"><span>인벨</span><span>대표 안진우</span><span>사업자등록번호 628-47-01025</span><a href="mailto:help@inbell.co.kr">help@inbell.co.kr</a></div></div></div>';
    var putFoot = function () { document.body.insertAdjacentHTML('beforeend', fh); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', putFoot); else putFoot();
  }
  if (page !== 'owner') {
    var bar = document.getElementById('tbar');
    var f = function () { bar.classList.toggle('lt', !document.body.classList.contains('dark')); };
    new MutationObserver(f).observe(document.body, { attributes: true, attributeFilter: ['class'] }); f();
  }
})();
