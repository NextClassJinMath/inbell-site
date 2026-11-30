/* 세션 103-C-1 — 상단 바 공용 부품: <script src="…/assets/topbar.js" data-page="owner|parent|help|get"></script> 자리에 바를 넣는다(모양 = assets/topbar.css).
 * 링크 주소는 이 파일 주소에서 거꾸로 셈 → 공개 사이트(/ · /parent · /get)든 숨김 폴더(/p-…/)든 그 안에서 돈다.
 * owner = 원장 페이지가 장면마다 .lt(밝음) · 탭 .cur 를 직접 바꿈 · 그 밖 = body.dark(어두운 장) 따라 .lt · 지금 페이지 탭 .cur. */
(function () {
  var s = document.currentScript; if (!s) return;
  var page = s.getAttribute('data-page') || '';
  var base = new URL('..', s.src).pathname;  // …/assets/topbar.js → …/
  var svg = '<svg width="30" height="30" viewBox="0 80 1024 1024" aria-hidden="true"><defs><clipPath id="chtb"><path d="M352 330 C340 480 306 620 196 742 L828 742 C718 620 684 480 672 330 A172 172 0 0 0 352 330 Z"/><path d="M150 742 H874 a24 24 0 0 1 24 24 v42 a24 24 0 0 1 -24 24 H150 a24 24 0 0 1 -24 -24 v-42 a24 24 0 0 1 24 -24 Z"/><circle cx="512" cy="876" r="88"/></clipPath></defs><rect x="0" y="80" width="1024" height="1024" rx="230" fill="#1d1d76"/><g clip-path="url(#chtb)"><rect x="0" y="80" width="1024" height="1200" fill="#ffffff"/><polygon points="0,287 1024,1021 1024,1200 0,1200" fill="#d6d6e6"/></g></svg>';
  var tabs = [['help/', '기능 안내', 'help'], ['get', '다운로드']];  // 11-30 5회차 — 메뉴 = 기능 안내 · 다운로드 둘(로그인 · 휴대폰 앱 안내 창 뺌 · 로고 = 원장님께 영상)  // [주소, 글자, data-page(없으면 주소)] · 기능 안내 = /help/(앱 세션 165 · 167 이름)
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
  // 11-29 — 맨 아래 사이트맵(모든 페이지 같은 한 벌) · 11-30 4회차 = 네 묶음 · 가장 긴 묶음 3줄(지난 약관 · 계정 삭제는 약관 목록 · 개인정보처리방침에서)
  {
    var SM = [
      ['소개 영상', null, [['', '원장님께'], ['parent', '학부모님께']]],  // 11-30 6회차 — 묶음 제목 「소개」 → 「소개 영상」
      ['사용하기', null, [['help/', '기능 안내'], ['get', '다운로드']]],
      ['인벨', null, [['news/', '인벨 소식'], ['mailto:help@inbell.co.kr', '문의하기']]],
      // 11-30 7회차 — 약관 = 두 줄(개인정보처리방침 · 이용약관 → 약관 목록) · 셋째 값 = 그 줄을 굵게 할 페이지들
      ['약관', 'terms/all/', [['privacy.html', '개인정보처리방침'], ['terms/all/', '이용약관', ['/terms/all', '/terms', '/terms/tuition.html', '/terms/history', '/terms/v3.html']]]]
    ];
    var norm = function (p) { return p.replace(/index\.html$/, '').replace(/\/$/, ''); };
    var here = norm(location.pathname.slice(base.length - 1));
    if (here.indexOf('/help') === 0) here = '/help';
    var fh = '<div class="sfoot" role="contentinfo"><div class="sf-in"><div class="sf-grid">';
    SM.forEach(function (g) {
      fh += '<div class="sf-g">' + (g[1] ? '<a class="sf-h" href="' + base + g[1] + '">' + g[0] + '</a>' : '<p class="sf-h">' + g[0] + '</p>');
      g[2].forEach(function (l) {
        var ext = /^(mailto:|https:)/.test(l[0]);
        var on = !ext && (l[2] ? l[2].indexOf(here) >= 0 : norm('/' + l[0]) === here);
        fh += '<a href="' + (ext ? l[0] : base + l[0]) + '"' + (/^https:/.test(l[0]) ? ' target="_blank" rel="noopener"' : '') + (on ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
      });
      fh += '</div>';
    });
    fh += '</div><div class="sf-co"><span>인벨</span><span>대표 안진우</span><span>사업자등록번호 628-47-01025</span><a href="mailto:help@inbell.co.kr">help@inbell.co.kr</a></div></div></div>';
    var deck = page === 'owner' || page === 'parent';
    // 11-30 4회차 — 바닥 고정: 내용이 창보다 짧으면 사이트맵 위 여백을 채워 회색 띠가 창 맨 아래에 붙음(사이트맵 아래 빈칸 0) · 길면 내용 끝 다음
    var stick = function (f) {
      var fit = function () {
        f.style.marginTop = '0px';
        var gap = window.innerHeight - (f.getBoundingClientRect().bottom + window.scrollY);  // 사이트맵 아래 끝 → 창 맨 아래까지 남는 높이
        if (gap > 0) f.style.marginTop = gap + 'px';
      };
      fit(); addEventListener('resize', fit); addEventListener('load', fit);
      if (window.ResizeObserver) new ResizeObserver(fit).observe(document.body);
    };
    // 11-30 4회차 — 원장님께 · 학부모님께 = 서랍 · 「사이트 전체 보기」 없앰 → 마지막 장 맨 아래에 같은 사이트맵을 깔아 둠
    var putFoot = function () {
      if (!deck) { document.body.insertAdjacentHTML('beforeend', fh); stick(document.body.lastElementChild); return; }
      document.querySelectorAll('.fixfoot').forEach(function (e) { e.remove(); });
      var par = document.querySelector('.ch.last .scroll');                   // 학부모님께 = 마지막 장 스크롤 끝
      if (par) {
        par.insertAdjacentHTML('beforeend', fh); par.classList.add('sf-par');
        // PC(1024 이상) = 내용만 줄여 사이트맵과 한 화면에(사이트맵은 줄이지 않음 · 다른 페이지와 같은 크기) · 휴대폰 · 태블릿 = 이어 내리기
        var ew = par.querySelector('.endwrap'), pf = par.lastElementChild;
        var zfit = function () { if (!ew) return; ew.style.zoom = 1; if (innerWidth < 1024) return;
          var z = Math.min(1, (par.clientHeight - pf.offsetHeight) / ew.scrollHeight); ew.style.zoom = z > 0 ? z.toFixed(3) : 1; };
        zfit(); addEventListener('resize', zfit); if (window.ResizeObserver) new ResizeObserver(zfit).observe(pf);
        return;
      }
      var last = document.querySelector('.slide:last-of-type');               // 원장님께 = 마지막 장 바닥(장면 줄이기 밖 = 다른 페이지와 같은 크기)
      if (!last) return;
      last.classList.add('sf-last', 'scroll'); last.insertAdjacentHTML('beforeend', fh);
      // 휴대폰 · 태블릿 = 마지막 장 안에서 이어 내림 — 내려 둔 상태에서 손가락을 내려도 앞 장으로 넘어가지 않게(맨 위에서만 앞 장)
      ['pointerup', 'touchend'].forEach(function (t) { last.addEventListener(t, function (e) { if (last.scrollTop > 0 && last.scrollHeight > last.clientHeight + 2) e.stopPropagation(); }); });
      var f = last.lastElementChild;
      var sync = function () { document.documentElement.style.setProperty('--sfh', f.offsetHeight + 'px'); };
      sync(); dispatchEvent(new Event('resize'));
      if (window.ResizeObserver) new ResizeObserver(function () { var o = getComputedStyle(document.documentElement).getPropertyValue('--sfh'); sync(); if (o.trim() !== f.offsetHeight + 'px') dispatchEvent(new Event('resize')); }).observe(f);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', putFoot); else putFoot();
  }
  if (page !== 'owner') {
    var bar = document.getElementById('tbar');
    var f = function () { bar.classList.toggle('lt', !document.body.classList.contains('dark')); };
    new MutationObserver(f).observe(document.body, { attributes: true, attributeFilter: ['class'] }); f();
  }
})();
