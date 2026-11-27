// Chrono Lattice — deterministic interactive harmonic lattice for ABX SeriesCode
(function () {
  const td = window.abx && window.abx.tokenData ? window.abx.tokenData : { hash: '0x27112026cafe', tokenId: '0' };
  const pr = window.abx && window.abx.params ? window.abx.params : {};
  const h = (td.hash || '0x1234').replace(/^0x/, '').padEnd(64, '0');
  const rng = (i) => parseInt(h.slice((i * 4) % 60, ((i * 4) % 60) + 4), 16) / 65535;
  const palettes = {
    Solar: ['#120f17', '#f6c95d', '#e86f3a', '#fff3d1'],
    Tidal: ['#091926', '#38bdf8', '#2dd4bf', '#e0f2fe'],
    Obsidian: ['#101218', '#a78bfa', '#f472b6', '#f3f4f6'],
    Verdant: ['#0d1c14', '#4ade80', '#facc15', '#ecfdf5'],
  };
  const pNames = Object.keys(palettes);
  const pName = palettes[pr.palette] ? pr.palette : pNames[Math.floor(rng(0) * pNames.length)];
  const sym = 5 + Math.floor(rng(1) * 7);
  const rings = Number(pr.rings) >= 12 && Number(pr.rings) <= 28 ? Number(pr.rings) : 16 + Math.floor(rng(2) * 11);
  const twist = (rng(3) - 0.5) * 0.16;
  const pal = palettes[pName];
  if (window.abx && window.abx.traits) {
    window.abx.traits({ Palette: pName, Symmetry: sym, Rings: rings, Architecture: 'Chain-Native JS' });
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 900;
  canvas.style.cssText = 'display:block;width:100vw;height:100vh;object-fit:contain;background:' + pal[0];
  document.body.style.margin = '0';
  document.body.style.overflow = 'hidden';
  document.body.style.background = pal[0];
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let phase = 0, mx = 0.5, my = 0.5, paused = false, mode = 0;
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width;
    my = (e.clientY - r.top) / r.height;
  });
  canvas.addEventListener('click', () => { mode = (mode + 1) % 3; });
  window.addEventListener('keydown', (e) => { if (e.code === 'Space') paused = !paused; });
  function draw() {
    if (!paused) phase += 0.012;
    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, 900, 900);
    ctx.save();
    ctx.translate(450, 450);
    for (let s = 0; s < sym; s++) {
      ctx.save();
      ctx.rotate((s * Math.PI * 2) / sym + phase * 0.18);
      for (let i = 1; i <= rings; i++) {
        const rad = i * (320 / rings);
        const w = Math.sin(phase * 2 + i * 0.35 + mx * 4) * (14 + my * 28);
        const rot = i * twist + (mode === 1 ? Math.cos(phase + i * 0.2) * 0.2 : 0);
        ctx.save();
        ctx.rotate(rot);
        ctx.strokeStyle = pal[1 + (i % 3)];
        ctx.globalAlpha = 0.22 + (i / rings) * 0.68;
        ctx.lineWidth = 1.4 + (i % 4) * 0.55;
        ctx.beginPath();
        if (mode === 2) {
          ctx.rect(w * 0.4 - 16, rad * 0.65 - 16, 26 + i * 1.6, 26 + i * 1.6);
        } else {
          ctx.arc(w * 0.45, rad * 0.68, 14 + i * 1.9, 0, Math.PI * 2);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
    requestAnimationFrame(draw);
  }
  draw();
})();
