import { useEffect, useRef } from 'react';

export default function LiquidReveal({ baseSrc, revealSrc }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const reducedMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (reducedMotion.current) return;

    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const afterImg = new Image();
    afterImg.crossOrigin = 'anonymous';
    afterImg.src = revealSrc;

    const brushRadius = 95;
    const decay = 0.016;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cw, ch, radius, coverCanvas, coverCtx, brushCanvas, brushCtx, diam;
    let points = [];
    let lastPt = null;
    let idle = 0;
    let drawing = false;
    let animId;

    function coverFit(img, w, h) {
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let sw, sh, sx, sy;
      if (cr > ir) {
        sw = img.naturalWidth; sh = sw / cr;
        sx = 0; sy = (img.naturalHeight - sh) / 2;
      } else {
        sh = img.naturalHeight; sw = sh * cr;
        sy = 0; sx = (img.naturalWidth - sw) / 2;
      }
      return { sx, sy, sw, sh };
    }

    function drawCover() {
      if (!coverCtx || !afterImg.naturalWidth) return;
      const { sx, sy, sw, sh } = coverFit(afterImg, cw, ch);
      coverCtx.clearRect(0, 0, cw, ch);
      coverCtx.drawImage(afterImg, sx, sy, sw, sh, 0, 0, cw, ch);
    }

    function sizeCanvas() {
      const rect = wrap.getBoundingClientRect();
      cw = Math.round(rect.width * dpr);
      ch = Math.round(rect.height * dpr);
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      radius = brushRadius * dpr;
      diam = Math.ceil(radius * 2);

      coverCanvas = document.createElement('canvas');
      coverCanvas.width = cw; coverCanvas.height = ch;
      coverCtx = coverCanvas.getContext('2d');

      brushCanvas = document.createElement('canvas');
      brushCanvas.width = diam; brushCanvas.height = diam;
      brushCtx = brushCanvas.getContext('2d');

      drawCover();
    }

    afterImg.onload = drawCover;

    const ro = new ResizeObserver(() => sizeCanvas());
    ro.observe(wrap);
    sizeCanvas();

    function stamp(x, y) {
      const c = diam / 2;
      brushCtx.clearRect(0, 0, diam, diam);
      brushCtx.globalCompositeOperation = 'source-over';
      const grad = brushCtx.createRadialGradient(c, c, 0, c, c, c);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.82)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      brushCtx.fillStyle = grad;
      brushCtx.fillRect(0, 0, diam, diam);
      brushCtx.globalCompositeOperation = 'source-in';
      brushCtx.drawImage(coverCanvas, x - c, y - c, diam, diam, 0, 0, diam, diam);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(brushCanvas, x - c, y - c);
    }

    function tick() {
      if (points.length > 0) { drawing = true; idle = 0; }
      else { drawing = false; idle++; }

      if (idle > 120) { ctx.clearRect(0, 0, cw, ch); return; }

      const fade = drawing ? decay : Math.min(decay + idle * 0.004, 0.5);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${fade})`;
      ctx.fillRect(0, 0, cw, ch);

      if (drawing) {
        for (const p of points) stamp(p.x, p.y);
        points = [];
      }
      animId = requestAnimationFrame(tick);
    }
    animId = requestAnimationFrame(tick);

    function onPointerMove(e) {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) * dpr;
      const y = (e.clientY - rect.top) * dpr;

      if (x < -radius || y < -radius || x > cw + radius || y > ch + radius) {
        lastPt = null; return;
      }

      if (!lastPt) {
        lastPt = { x, y }; points.push({ x, y });
        if (idle > 120) { idle = 0; animId = requestAnimationFrame(tick); }
        return;
      }

      const dx = x - lastPt.x, dy = y - lastPt.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const step = Math.max(radius * 0.3, 1);
      const n = Math.min(Math.ceil(dist / step), 60);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        points.push({ x: lastPt.x + dx * t, y: lastPt.y + dy * t });
      }
      lastPt = { x, y };
      if (idle > 120) { idle = 0; animId = requestAnimationFrame(tick); }
    }

    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [revealSrc]);

  return (
    <div className="liquid-wrap" ref={wrapRef}>
      <img src={baseSrc} alt="Portfolio showcase" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
