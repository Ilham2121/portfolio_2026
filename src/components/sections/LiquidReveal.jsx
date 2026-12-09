import { useEffect, useRef } from 'react';

export default function LiquidReveal({ baseSrc, revealSrc }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!revealSrc || typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isTouchOnly = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
    if (reducedMotion || isTouchOnly) return undefined;

    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const afterImg = new Image();
    afterImg.crossOrigin = 'anonymous';
    afterImg.src = revealSrc;

    const brushRadius = 95;
    const decay = 0.016;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cw = 0;
    let ch = 0;
    let radius = 0;
    let diam = 0;
    let coverCanvas = null;
    let coverCtx = null;
    let brushCanvas = null;
    let brushCtx = null;
    let maskCanvas = null;
    let maskCtx = null;
    let wrapRect = wrap.getBoundingClientRect();

    let points = [];
    let lastPt = null;
    let idle = 0;
    let drawing = false;
    let inView = true;
    let animId = 0;

    function coverFit(img, w, h) {
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let sw, sh, sx, sy;
      if (cr > ir) {
        sw = img.naturalWidth;
        sh = sw / cr;
        sx = 0;
        sy = (img.naturalHeight - sh) * 0.2;
      } else {
        sh = img.naturalHeight;
        sw = sh * cr;
        sy = 0;
        sx = (img.naturalWidth - sw) / 2;
      }
      return { sx, sy, sw, sh };
    }

    function drawCover() {
      if (!coverCtx || !afterImg.naturalWidth || !cw || !ch) return;
      const { sx, sy, sw, sh } = coverFit(afterImg, cw, ch);
      coverCtx.clearRect(0, 0, cw, ch);
      coverCtx.drawImage(afterImg, sx, sy, sw, sh, 0, 0, cw, ch);
    }

    function updateRect() {
      wrapRect = wrap.getBoundingClientRect();
    }

    function sizeCanvas() {
      updateRect();
      cw = Math.max(1, Math.round(wrapRect.width * dpr));
      ch = Math.max(1, Math.round(wrapRect.height * dpr));
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.width = `${wrapRect.width}px`;
      canvas.style.height = `${wrapRect.height}px`;
      radius = brushRadius * dpr;
      diam = Math.max(2, Math.ceil(radius * 2));

      coverCanvas = document.createElement('canvas');
      coverCanvas.width = cw;
      coverCanvas.height = ch;
      coverCtx = coverCanvas.getContext('2d');

      brushCanvas = document.createElement('canvas');
      brushCanvas.width = diam;
      brushCanvas.height = diam;
      brushCtx = brushCanvas.getContext('2d');

      // Pre-render brush radial gradient once per resize
      maskCanvas = document.createElement('canvas');
      maskCanvas.width = diam;
      maskCanvas.height = diam;
      maskCtx = maskCanvas.getContext('2d');
      const c = diam / 2;
      const grad = maskCtx.createRadialGradient(c, c, 0, c, c, c);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.82)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      maskCtx.fillStyle = grad;
      maskCtx.fillRect(0, 0, diam, diam);

      drawCover();
    }

    afterImg.onload = drawCover;

    const ro = new ResizeObserver(sizeCanvas);
    ro.observe(wrap);
    sizeCanvas();

    function stamp(x, y) {
      if (!afterImg.naturalWidth) return;
      const c = diam / 2;
      brushCtx.clearRect(0, 0, diam, diam);
      brushCtx.globalCompositeOperation = 'source-over';
      brushCtx.drawImage(maskCanvas, 0, 0);
      brushCtx.globalCompositeOperation = 'source-in';
      brushCtx.drawImage(coverCanvas, x - c, y - c, diam, diam, 0, 0, diam, diam);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(brushCanvas, x - c, y - c);
    }

    function startLoop() {
      if (!animId && inView) {
        animId = requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (!inView) {
        animId = 0;
        return;
      }

      if (points.length > 0) {
        drawing = true;
        idle = 0;
      } else {
        drawing = false;
        idle++;
      }

      if (idle > 120) {
        ctx.clearRect(0, 0, cw, ch);
        animId = 0;
        return;
      }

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

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (!inView) {
          if (animId) {
            cancelAnimationFrame(animId);
            animId = 0;
          }
          ctx.clearRect(0, 0, cw, ch);
          points = [];
          lastPt = null;
        } else {
          updateRect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    function onPointerMove(e) {
      if (!inView || e.pointerType === 'touch') return;
      const x = (e.clientX - wrapRect.left) * dpr;
      const y = (e.clientY - wrapRect.top) * dpr;

      if (x < -radius || y < -radius || x > cw + radius || y > ch + radius) {
        lastPt = null;
        return;
      }

      if (!lastPt) {
        lastPt = { x, y };
        points.push({ x, y });
        idle = 0;
        startLoop();
        return;
      }

      const dx = x - lastPt.x;
      const dy = y - lastPt.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const step = Math.max(radius * 0.3, 1);
      const n = Math.min(Math.ceil(dist / step), 60);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        points.push({ x: lastPt.x + dx * t, y: lastPt.y + dy * t });
      }
      lastPt = { x, y };
      idle = 0;
      startLoop();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateRect);
      if (animId) cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
    };
  }, [revealSrc]);

  return (
    <div className="liquid-wrap" ref={wrapRef}>
      <img
        src={baseSrc}
        alt="Ilham Aly Abdillah portrait"
        fetchPriority="high"
        decoding="async"
      />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
