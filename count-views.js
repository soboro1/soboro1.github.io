// 閲覧数を GoatCounter（https://soboro.goatcounter.com）で数える。Cookieは使わない。
// 自分の閲覧を数えない: https://soboro1.github.io/#toggle-goatcounter を一度開く（もう一度開くと元に戻る）
(() => {
  const physics = location.pathname.startsWith('/butsuri/');
  // 物理基礎は単元ごとに数える。?v=1 などの違いは同じページとして数える
  const path = () => {
    if (!physics) return location.pathname.replace(/index\.html$/, '');
    const el = document.getElementById(location.hash.slice(1));
    return '/butsuri/' + (el?.closest('.unit')?.id || 'vt');
  };
  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.dataset.goatcounter = 'https://soboro.goatcounter.com/count';
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.onload = () => {
    let last = '';
    const hit = () => {
      if (document.visibilityState !== 'visible') return;
      const p = path();
      if (p !== last) { last = p; window.goatcounter.count({ path: p }); }
    };
    hit();
    document.addEventListener('visibilitychange', () => { if (!last) hit(); });
    if (physics) addEventListener('hashchange', () => { if (document.getElementById(location.hash.slice(1))?.closest('.unit')) hit(); });
  };
  document.head.append(s);
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href$=".pdf"]');
    if (a) window.goatcounter.count?.({ path: 'pdf-' + a.pathname.split('/').pop(), title: 'PDFを開いた', event: true });
  });
})();
