// 開催中のイベント（トップの枠・全ページの上の帯・Wiki の札の文）。日付が過ぎたら自動で消える。
// 足す時は EV に1行。from/to は日本時間で、to の日の0時に終わる。ためす時は ?day=2026-12-28
(function () {
  var EV = [
    { g: 'rc', from: '2026-12-31', to: '2027-01-21', s: '奪装機リコシェ 配信スタート（iPhone・無料）', u: '/games/ricochet/', b: '新作' },
    { g: 'og', from: '2026-12-21', to: '2026-12-28', s: 'ORANGE GEAR 陣営戦 はじまりました' },
    { g: 'op', from: '2026-12-22', to: '2026-12-29', s: 'OPARTS DIVE 陣営戦「共鳴の刻」開催中' },
    { g: 'og', from: '2026-12-07', to: '2026-12-28', s: 'ORANGE GEAR クリスマスガチャ 12/27まで' },
    { g: 'og', from: '2026-12-15', to: '2027-02-01', s: 'ORANGE GEAR 制服ガチャ 必殺技はシロ級' },
    { g: 'op', from: '2026-12-18', to: '2027-01-01', s: 'OPARTS DIVE 「聖夜の防衛線」12/31まで' },
    { g: 'op', from: '2026-12-25', to: '2027-01-08', s: 'OPARTS DIVE「年越しの塔」1/7まで' },
    { g: 'og', from: '2026-12-28', to: '2027-01-15', s: 'ORANGE GEAR 年越しガチャ 1/14まで' }
  ];
  // Wiki などの ORANGE GEAR の札に出す文
  var OG = [
    { to: '2026-12-28', s: 'クリスマスガチャ 12/27まで、制服ガチャ 1/31まで開催中。はさんで倒すバトルRPG・iPhone 基本無料' },
    { to: '2027-01-15', s: '年越しガチャ（巫女のカグラ）1/14まで、制服ガチャ 1/31まで開催中。はさんで倒すバトルRPG・iPhone 基本無料' },
    { to: '2027-02-01', s: '制服ガチャ 1/31まで開催中。はさんで倒すバトルRPG・iPhone 基本無料' }
  ];
  var q = /[?&]day=(\d{4}-\d\d-\d\d)/.exec(location.search);
  var now = q ? Date.parse(q[1] + 'T12:00:00+09:00') : Date.now();
  var T = function (d) { return Date.parse(d + 'T00:00:00+09:00'); };
  var on = EV.filter(function (e) { return now >= T(e.from) && now < T(e.to); });
  var bar = document.getElementById('evbar');
  if (bar && on.length) {
    var top = location.pathname === '/' || location.pathname === '/index.html';
    var css = document.createElement('style');
    css.textContent = '#evbar{display:flex;box-sizing:border-box;width:100%;max-width:none;margin:0;justify-content:center;gap:6px 26px;position:relative;z-index:5;padding:9px 14px;font:700 13.5px/1.5 "Noto Sans JP",sans-serif;color:#07090f;background:linear-gradient(90deg,#ffb347,#ff7a1a 50%,#ffb347);overflow:hidden}' +
      '#evbar a{color:#07090f;text-decoration:none;margin:0;white-space:nowrap}#evbar a:hover{text-decoration:underline}' +
      '#evbar b{font:700 11px/1.6 Inter,"Noto Sans JP",sans-serif;margin-right:7px;padding:2px 8px;border-radius:999px;background:#07090f;color:#ffb347}' +
      '@media(max-width:1100px){#evbar a{display:none}#evbar a.on{display:block;overflow:hidden;text-overflow:ellipsis;max-width:100%}}@media(max-width:600px){#evbar{font-size:12px;padding:8px 10px}#evbar b{font-size:10px;padding:1px 6px;margin-right:5px}}';
    document.head.appendChild(css);
    bar.className = '';
    bar.innerHTML = on.slice(0, 3).map(function (e, i) { return '<a href="' + (e.u || (top ? '' : '/') + '#events') + '"' + (i ? '' : ' class="on"') + '><b>' + (e.b || '開催中') + '</b>' + e.s + '</a>'; }).join('');
    var as = bar.children, k = 0;
    if (as.length > 1) setInterval(function () { as[k].className = ''; k = (k + 1) % as.length; as[k].className = 'on'; }, 4500);
  }
  var run = function () {
    var og = OG.filter(function (e) { return now < T(e.to); })[0];
    document.querySelectorAll(on.some(function (e) { return !e.u; }) ? '.gnews' : '.x-none').forEach(function (n) { n.style.display = 'none'; });
    if (og && now >= T('2026-12-15')) document.querySelectorAll('[data-ev="og"]').forEach(function (n) { n.textContent = og.s; });
    var sec = document.getElementById('events'); if (!sec) return;
    var left = 0;
    sec.querySelectorAll('.evc').forEach(function (c) {
      var d = c.dataset, show = now >= T(d.show || d.from) && now < T(d.to);
      c.hidden = !show; if (!show) return; left++;
      var b = c.querySelector('.st'), n = Math.ceil((T(d.to) - now) / 864e5);
      if (now < T(d.from)) { b.textContent = d.from.slice(5).replace(/^0?(\d+)-0?(\d+)$/, '$1/$2') + ' から'; b.className = 'st soon'; }
      else { b.textContent = n <= 1 ? '今日まで' : 'あと' + n + '日'; b.className = 'st'; }
    });
    sec.querySelectorAll('.evg').forEach(function (g) { g.hidden = !g.querySelector('.evc:not([hidden])'); });
    sec.hidden = !left;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
