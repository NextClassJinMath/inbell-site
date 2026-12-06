/* 세션 102-M — 「인벨 다운로드」 버튼 하나 · 기기 인식(대장님 10-23)
 *  Android → Google Play · iPhone/iPad → App Store · Windows → PC 프로그램(PC_SETUP_URL · 비어 있으면 /get#pc) · Mac · 그 밖 → /get
 *  쓰는 법: <div class="dlbtn"></div> 자리마다 버튼 + 작은 글(기기 이름만 · 대장님 10-23 · 배지 없음) + 「다른 기기 ›」(/get) 이 들어간다.
 *  /get 페이지는 window.INBELL_DL.os 로 지금 기기 줄을 맨 위에 진하게.
 *  시험: 주소 끝 ?os=android|ios|windows|mac 로 인식 결과를 강제(확인용 · 공개판에도 남아 있어도 무해).
 */
(function () {
  // 103-C-1 — 다운로드 페이지 주소를 이 파일 주소에서 셈(공개 사이트 = /get/ · 숨김 폴더 = /p-…/get/)
  // 103-C-8 — Mac 설치 파일을 사이트에서 뺌(설치 파일 안에 공개 전 비밀 주소가 들어 있음 · 대장님 결정 기다림) · 빈 칸 = 곧 열려요
  // 앱 세션 132 — 공개(대장님 11-03): 공개 주소판 두 설치 파일 = 이 저장소 릴리스(서명·공증 Mac · Windows 서명 없음)
  // 앱 세션 137-3 — PC 1.0.9(세로 축소 아이콘) = 릴리스 pc-1.0.9
  // 앱 세션 176 ⑱ — PC 1.0.12(진짜 최대화 · 창 붙이기) = 릴리스 pc-1.0.12
  // 앱 세션 197 — 윈도우 · 맥 판을 따로(윈도우 1.0.13 끌어다 놓기 · 맥은 1.0.12 그대로) · 판 번호는 pc/latest.json 의 "win" · "mac" 과 맞춘다
  var WIN_REL = 'https://github.com/NextClassJinMath/inbell-site/releases/download/pc-1.0.13/';
  // 앱 세션 198 — 맥도 1.0.13(서명 · 공증 · 같은 릴리스 pc-1.0.13)
  var MAC_REL = 'https://github.com/NextClassJinMath/inbell-site/releases/download/pc-1.0.13/';
  var MAC = MAC_REL + 'Inbell-1.0.13.dmg';
  var GET = new URL('../get/', (document.currentScript && document.currentScript.src) || location.href).pathname;
  // PC 설치 파일 주소 — 공개 때 이 한 줄만 바꾼다(빈 칸 = /get#pc). 비밀 주소는 이 공개 저장소에 절대 적지 않는다.
  var PC_SETUP_URL = WIN_REL + 'Inbell-Setup.exe';
  var PLAY = 'https://play.google.com/store/apps/details?id=com.jinuri.inbell';
  var APPSTORE = 'https://apps.apple.com/kr/app/id6818784496';
  var ua = navigator.userAgent || '';
  var force = (new URLSearchParams(location.search).get('os') || '').toLowerCase();
  var os = force || (/android/i.test(ua) ? 'android'
    : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1 && !/chrome\/|crios|edg\/|firefox/i.test(ua)) ? 'ios'
    : /windows/i.test(ua) ? 'windows'
    : /macintosh|mac os x/i.test(ua) ? 'mac' : 'other');
  var T = {
    android: { href: PLAY, text: '인벨 앱 다운로드', ext: true, sub: '' },
    ios: { href: APPSTORE, text: '인벨 앱 다운로드', ext: true, sub: '' },
    windows: PC_SETUP_URL ? { href: PC_SETUP_URL, text: 'Windows용 다운로드', ext: false, sub: '' }
                          : { off: true, text: 'Windows용은 곧 열려요', sub: '' },
    mac: MAC ? { href: MAC, text: 'Mac용 다운로드', ext: false, sub: '' } : { off: true, text: 'Mac용은 곧 열려요', sub: '' },
    other: { href: GET, text: '인벨 앱 다운로드', ext: false, sub: '' }
  };
  var t = T[os] || T.other;
  window.INBELL_DL = { os: os, PLAY: PLAY, APPSTORE: APPSTORE, PC_SETUP_URL: PC_SETUP_URL, MAC: MAC };
  function fill() {
    document.querySelectorAll('.dlbtn').forEach(function (w) {
      if (w.dataset.done) return; w.dataset.done = '1';
      var a;
      if (t.off) { a = document.createElement('span'); a.className = 'dl-main off'; a.setAttribute('aria-disabled', 'true'); }
      else { a = document.createElement('a'); a.className = 'dl-main'; a.href = t.href; if (t.ext) { a.target = '_blank'; a.rel = 'noopener'; } }
      a.textContent = t.text;
      w.appendChild(a);
      if (t.sub) {
        var row = document.createElement('div'); row.className = 'dl-sub';
        var o = document.createElement('a'); o.href = GET; o.textContent = t.sub;
        row.appendChild(o); w.appendChild(row);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
