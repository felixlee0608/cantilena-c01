(() => {
  if (window.__featureTour) return;
  if (!document.getElementById('featureLayerStyle')) {
    const st = document.createElement('style');
    st.id = 'featureLayerStyle';
    st.textContent = `
      #featureLayer{position:fixed;inset:0;z-index:90000;pointer-events:none;overflow:hidden;
        font-family:"Helvetica Neue","PingFang SC","Hiragino Sans GB",sans-serif;color:#f1e7d3}
      #featureSvg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
      #featureSvg .fl{stroke:rgba(218,183,122,.72);stroke-width:1.2;stroke-dasharray:3 4}
      #featureSvg .fd{fill:#dbc08a;filter:drop-shadow(0 0 6px rgba(255,190,110,.8))}
      #featureSvg .fr{fill:none;stroke:rgba(218,183,122,.42);stroke-width:1}
      .fc{position:absolute;left:0;top:0;min-width:16em;max-width:23em;padding:.65em .95em .7em;
        border-left:2px solid rgba(218,183,122,.82);
        background:linear-gradient(90deg,rgba(8,9,11,.82),rgba(8,9,11,.28) 74%,rgba(8,9,11,0));
        opacity:0;transition:opacity .3s ease;will-change:transform}
      .fc.on{opacity:1}
      .fc .kk{font-size:1em;letter-spacing:.18em;color:#d9b87a;line-height:1.1;font-weight:500}
      .fc .cn{font-size:1.18em;letter-spacing:.04em;color:#f3ead8;line-height:1.35;margin-top:5px}
      .fc .en{font-size:.58em;letter-spacing:.16em;color:rgba(236,227,206,.42);line-height:1.3;margin-top:5px}
      .fc .rule{width:34px;height:1px;background:rgba(218,183,122,.55);margin:8px 0 0}
    `;
    document.head.appendChild(st);
  }
  const layer = document.createElement('div');
  layer.id = 'featureLayer';
  layer.innerHTML = '<svg id="featureSvg"></svg><div id="featureCards"></div>';
  document.body.appendChild(layer);
  const svg = document.getElementById('featureSvg');
  const S = Math.max(1, window.innerWidth / 1920);
  layer.style.fontSize = (17 * S) + 'px';
  const host = document.getElementById('featureCards');
  const NS = 'http://www.w3.org/2000/svg';
  const keyAnchor = tag => {
    const k = __A.S.keys.find(k => k.tag === tag);
    return k ? [k.x, -192, 54] : [0, -192, 54];
  };
  const FEATURES = {
    transport: [
      { k: 'EJECT', cn: '弹出磁带仓', en: 'OPEN THE CASSETTE DOOR', a: keyAnchor('eject'), dx: -520, dy: -240 },
      { k: 'PREV', cn: '上一曲', en: 'PREVIOUS TRACK', a: keyAnchor('rew'), dx: -430, dy: -10 },
      { k: 'PLAY / PAUSE', cn: '播放 / 暂停', en: 'TRANSPORT', a: keyAnchor('play'), dx: -80, dy: 30 },
      { k: 'NEXT', cn: '下一曲', en: 'NEXT TRACK', a: keyAnchor('ff'), dx: 150, dy: -10 },
      { k: 'STOP', cn: '停止', en: 'STOP THE TAPE', a: keyAnchor('stop'), dx: 280, dy: -240 }
    ],
    control: [
      { k: 'VOLUME', cn: '音量旋钮', en: '10-STEP ANALOG GAIN', a: [175, 210.5, 46], dx: 120, dy: -100 },
      { k: 'NR', cn: '降噪开关', en: 'NOISE REDUCTION', a: [-214, 210, 14], dx: -380, dy: 260 },
      { k: 'VU METERS', cn: '左右声道电平', en: 'L / R VU', a: [-120, 80, 58], dx: -60, dy: 220 },
      { k: 'OLED', cn: '曲目 · 时间 · 状态', en: 'TRACK / TIME / MODE', a: [0, 86, 60], dx: -260, dy: -250 }
    ],
    cassette: [
      { k: 'CASSETTE DOOR', cn: '磁带仓 · 双卷轴', en: 'SPRING-LOADED LID', a: [0, -20, 42], dx: -430, dy: -40 },
      { k: 'TAPE WINDOW', cn: '磁带路径与卷轴', en: 'DUAL CAPSTAN REELS', a: [0, -56, 36], dx: 280, dy: 40 }
    ],
    body: [
      { k: 'WALNUT SIDE', cn: '胡桃木侧板', en: 'SOLID WALNUT', a: [-265, 10, 0], dx: -380, dy: -100 },
      { k: 'ALUMINIUM BODY', cn: '铝合金机身', en: 'MACHINED ALUMINIUM', a: [0, 250, 0], dx: 80, dy: -180 },
      { k: 'DIMENSIONS', cn: '530 × 420 × 84', en: 'W 530 / D 420 / H 84', a: [0, 0, 0], dx: 240, dy: 100 }
    ],
    front: [
      { k: 'FRONT', cn: '正面控制区', en: 'CONTROLS · VU · OLED', a: [-40, 80, 60], dx: -430, dy: -170 }
    ],
    side: [
      { k: 'SIDE', cn: '胡桃木侧板', en: 'SOLID WALNUT', a: [-265, 10, 0], dx: -390, dy: -90 }
    ],
    top: [
      { k: 'TOP', cn: '铝合金上盖 · 卷轴', en: 'TOP PLATE / SPINDLE', a: [0, 250, 0], dx: 70, dy: -180 }
    ],
    back: [
      { k: 'BACK', cn: '电池仓 · DC IN', en: 'BATTERY / DC 5V', a: [0, 20, -42], dx: -420, dy: -100 }
    ]
  };
  let active = [];
  let shown = false;
  function clear() {
    active = [];
    host.innerHTML = '';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }
  function show(group) {
    clear();
    const list = FEATURES[group] || [];
    for (const f of list) {
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('class', 'fl');
      const ring = document.createElementNS(NS, 'circle');
      ring.setAttribute('class', 'fr');
      ring.setAttribute('r', String(12 * S));
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('class', 'fd');
      dot.setAttribute('r', String(3.2 * S));
      svg.appendChild(line); svg.appendChild(ring); svg.appendChild(dot);
      const card = document.createElement('div');
      card.className = 'fc';
      card.innerHTML = '<div class="kk">' + f.k + '</div><div class="cn">' + f.cn + '</div><div class="en">' + f.en + '</div><div class="rule"></div>';
      host.appendChild(card);
      active.push({ ...f, line, ring, dot, card });
    }
    shown = true;
    requestAnimationFrame(() => { for (const f of active) f.card.classList.add('on'); });
  }
  function hide() {
    shown = false;
    for (const f of active) f.card.classList.remove('on');
    setTimeout(() => { if (!shown) clear(); }, 380);
  }
  function update() {
    if (shown && active.length) {
      const W = window.innerWidth, H = window.innerHeight;
      for (const f of active) {
        let p;
        try { p = __A.act.project(f.a[0], f.a[1], f.a[2]); } catch (e) { p = null; }
        if (!p) continue;
        const x = p[0], y = p[1];
        const cw = f.card.offsetWidth || 300, ch = f.card.offsetHeight || 100;
        let cx = x + f.dx * S, cy = y + f.dy * S;
        cx = Math.max(24, Math.min(W - cw - 24, cx));
        cy = Math.max(24, Math.min(H - ch - 24, cy));
        f.card.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
        const edgeX = f.dx >= 0 ? cx : cx + cw;
        const edgeY = Math.max(cy + 12, Math.min(cy + ch - 12, y + (f.dy >= 0 ? 18 : -18) * S));
        f.line.setAttribute('x1', x); f.line.setAttribute('y1', y);
        f.line.setAttribute('x2', edgeX); f.line.setAttribute('y2', edgeY);
        f.dot.setAttribute('cx', x); f.dot.setAttribute('cy', y);
        f.ring.setAttribute('cx', x); f.ring.setAttribute('cy', y);
      }
    }
    requestAnimationFrame(update);
  }
  window.__featureTour = { show, hide };
  requestAnimationFrame(update);
})();
