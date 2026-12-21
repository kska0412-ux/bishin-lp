(() => {
  'use strict';
  const first = document.querySelector('.first-apply .cta');
  if (!first) return;

  // 申込み先と受付終了時の処理を本文のCTAと共通にする。
  const dock = document.createElement('div');
  dock.className = 'apply-dock';
  dock.hidden = true;
  dock.append(first.cloneNode(true));
  document.body.append(dock);

  function updateDock() {
    // 下から画面に入る前は表示せず、上端で見切れた時だけ固定する。
    const passed = first.getBoundingClientRect().top < 0;
    if (dock.hidden === passed) dock.hidden = !passed;
  }
  window.addEventListener('scroll', updateDock, {passive: true});
  window.addEventListener('resize', updateDock);
  window.addEventListener('pageshow', updateDock);
  updateDock();
})();
