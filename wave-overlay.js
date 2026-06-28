// wave-overlay.js — animated gradient waves clipped to a hero frame.
// Finds every <canvas class="cs2-hero-wave"> and draws purple→cyan waves
// anchored to the BOTTOM of its parent frame. The frame clips the canvas
// (overflow:hidden + border-radius) so the waves are masked to the image.

(function () {
  // purple #7b2fff → electric blue → cyan-blue (matches the --accent purple)
  const palette = [
    [123, 47, 255],   // purple
    [80, 80, 255],    // mid purple-blue
    [26, 95, 255],    // electric blue
    [20, 160, 255],   // sky blue
    [30, 207, 255],   // cyan blue
  ];

  // amp / yOff expressed as a FRACTION of frame height so the band always
  // scales to the image and stays parked near the bottom edge.
  const waves = [
    { ampF: 0.150, freq: 0.0090, speed: 1.30, phase: 0.0, ci: 0, alpha: 0.34, yOffF: 0.00 },
    { ampF: 0.120, freq: 0.0130, speed: 1.65, phase: 1.3, ci: 1, alpha: 0.28, yOffF: 0.05 },
    { ampF: 0.098, freq: 0.0170, speed: 1.10, phase: 2.5, ci: 2, alpha: 0.25, yOffF: -0.04 },
    { ampF: 0.074, freq: 0.0220, speed: 1.90, phase: 3.4, ci: 3, alpha: 0.22, yOffF: 0.03 },
    { ampF: 0.054, freq: 0.0280, speed: 1.00, phase: 4.9, ci: 4, alpha: 0.20, yOffF: -0.03 },
  ];

  function attach(canvas) {
    const ctx = canvas.getContext('2d');
    const frame = canvas.parentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0;

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = frame.clientWidth;
      H = frame.clientHeight;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(frame);
    else window.addEventListener('resize', size);

    // Baseline sits low in the frame so the wave band hugs the bottom edge.
    const baseline = () => H * 0.78;

    function getY(w, x, t) {
      const amp = w.ampF * H;
      return (
        baseline() + w.yOffF * H
        + Math.sin(x * w.freq + w.phase + t * w.speed) * amp
        + Math.sin(x * w.freq * 0.47 + t * w.speed * 0.6) * amp * 0.36
        + Math.sin(x * w.freq * 1.8 + t * 0.38) * amp * 0.10
      );
    }

    function drawWave(w, t) {
      const [r, g, b] = palette[w.ci];
      ctx.beginPath();
      ctx.moveTo(0, getY(w, 0, t));
      for (let x = 2; x <= W; x += 2) ctx.lineTo(x, getY(w, x, t));
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();

      const amp = w.ampF * H;
      const topY = baseline() + w.yOffF * H - amp - 8;
      const botY = H;
      const grad = ctx.createLinearGradient(0, topY, 0, botY);
      grad.addColorStop(0, `rgba(${r},${g},${b},${w.alpha})`);
      grad.addColorStop(0.55, `rgba(${r},${g},${b},${w.alpha * 0.55})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0.02)`);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    function drawGlow(t) {
      const lerpT = 0.5 + 0.5 * Math.sin(t * 0.22);
      const r = Math.round(123 + (30 - 123) * lerpT);
      const g = Math.round(47 + (207 - 47) * lerpT);
      const b = 255;
      const cx = W / 2 + Math.sin(t * 0.3) * W * 0.04;
      const cy = baseline();
      const g1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.6);
      g1.addColorStop(0, `rgba(${r},${g},${b},0.12)`);
      g1.addColorStop(0.5, `rgba(${r},${g},${b},0.05)`);
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);
    }

    function render(ts) {
      const t = ts / 1000;
      ctx.clearRect(0, 0, W, H);
      if (!W || !H) { requestAnimationFrame(render); return; }
      drawGlow(t);
      for (let i = waves.length - 1; i >= 0; i--) drawWave(waves[i], t);
      if (!reduce) requestAnimationFrame(render);
    }

    if (reduce) render(2400); // single static frame
    else requestAnimationFrame(render);
  }

  window.initHeroWaves = function () {
    document.querySelectorAll('.cs2-hero-wave').forEach(c => {
      if (c.__waveAttached) return;
      c.__waveAttached = true;
      attach(c);
    });
  };
})();
