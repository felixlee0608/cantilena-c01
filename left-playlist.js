(() => {
  if (window.__leftPlaylist) return;
  const S = Math.max(1, window.innerWidth / 1920);
  const st = document.createElement('style');
  st.textContent = `
    #leftPlaylist{position:fixed;left:${55*S}px;top:${80*S}px;width:${360*S}px;z-index:90001;
      color:#f1e7d3;pointer-events:none;font-family:"Helvetica Neue","PingFang SC",sans-serif;
      opacity:0;transform:translateX(-18px);transition:opacity .45s ease,transform .45s ease}
    #leftPlaylist.on{opacity:1;transform:translateX(0)}
    #leftPlaylist .lp-head{font-size:${11*S}px;letter-spacing:.22em;color:#c9a86c;
      padding-bottom:${10*S}px;border-bottom:1px solid rgba(201,168,108,.28)}
    #leftPlaylist .lp-head span{float:right;color:rgba(236,227,206,.36);letter-spacing:.14em}
    #leftPlaylist .lp-row{display:grid;grid-template-columns:${40*S}px 1fr auto;gap:${10*S}px;align-items:center;
      padding:${10*S}px ${10*S}px;border-left:2px solid transparent;color:rgba(236,227,206,.45)}
    #leftPlaylist .lp-row .n{font-size:${10*S}px;letter-spacing:.12em}
    #leftPlaylist .lp-row .t{font-size:${18*S}px;letter-spacing:.02em;line-height:1.25}
    #leftPlaylist .lp-row .d{font-size:${10*S}px;letter-spacing:.08em;color:rgba(236,227,206,.28)}
    #leftPlaylist .lp-row.active{color:#f3e6c9;border-left-color:#c9a86c;background:linear-gradient(90deg,rgba(201,168,108,.12),rgba(201,168,108,0))}
    #leftPlaylist .lp-row.active .n{color:#c9a86c}
    #leftPlaylist .lp-row.active .t{color:#fff3d9}
    #leftPlaylist .lp-row.active .d:before{content:"▶  ";color:#c9a86c}
  `;
  document.head.appendChild(st);
  const el = document.createElement('div');
  el.id = 'leftPlaylist';
  el.innerHTML = `<div class="lp-head">PLAYLIST <span>SIDE A · 03 TRACKS</span></div>
    <div class="lp-row" data-i="0"><span class="n">01</span><span class="t">听见向日葵的微笑</span><span class="d">4:22</span></div>
    <div class="lp-row" data-i="1"><span class="n">02</span><span class="t">海底游龙</span><span class="d">2:25</span></div>
    <div class="lp-row" data-i="2"><span class="n">03</span><span class="t">心中的日月</span><span class="d">3:57</span></div>`;
  document.body.appendChild(el);
  const rows = Array.from(el.querySelectorAll('.lp-row'));
  window.__leftPlaylist = {
    show() { el.classList.add('on'); },
    hide() { el.classList.remove('on'); },
    set(i) { rows.forEach((r, k) => r.classList.toggle('active', k === i)); }
  };
})();
