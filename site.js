// 試玩網頁版（henry-bee.github.io/mumble-pots-test）的開場：代替 app 版的 native.js
(() => {
  const ua = navigator.userAgent, q = location.search;
  // LINE 裡面的小瀏覽器不能加到主畫面，盆栽也留不住。加上這個參數，LINE 會改用手機的瀏覽器打開
  if (/\bLine\//.test(ua) && !/openExternalBrowser/.test(q)) { location.replace(location.pathname + '?openExternalBrowser=1'); return; }

  const BEAT = { tick: 6, light: 10, mid: 16, hard: 28, ok: [12, 60, 14] };
  window.NATIVE = {
    haptic: 'vibrate' in navigator,
    tap(k) { navigator.vibrate?.(BEAT[k]); },
    // 瀏覽器上方的顏色跟著天空
    bars() {
      const e = document.getElementById(document.getElementById('d-book').open ? 'd-book' : 'scene');
      document.querySelector('meta[name=theme-color]').content = getComputedStyle(e).backgroundColor;
    },
    async share(blob) {
      const file = new File([blob], 'mumble-pots.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch (e) { /* 自己關掉分享選單 */ } return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    },
  };

  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
  script('lang.js').then(() => {
    /* global LANG */
    // 加到主畫面時用的名稱
    document.querySelector('meta[name=apple-mobile-web-app-title]').content = LANG === 'en' ? 'Mumble Pots' : '碎念盆栽';
    document.querySelector('link[rel=manifest]').href = `manifest.${LANG}.json`;
    return script(`app.${LANG}.js`);
  });
  navigator.storage?.persist?.().catch(() => {});
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
