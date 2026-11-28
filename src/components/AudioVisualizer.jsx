import React, { useEffect, useRef } from 'react';

export function AudioVisualizer({ isPlaying, playbackRate = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Floating particles
    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.2 + 0.8,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const radialBars = 64;
    const radialHeights = new Array(radialBars).fill(0);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const speed = isPlaying ? 0.035 * playbackRate : 0.006;
      t += speed;

      // Simulated beat energy (0..1)
      const bass = isPlaying
        ? Math.pow((Math.sin(t * 2.4) + 1) / 2, 2) * 0.7 +
          Math.pow((Math.sin(t * 4.8 + 1.2) + 1) / 2, 3) * 0.3
        : 0.12;

      const cx = w / 2;
      const cy = h * 0.36;

      // 1. Dynamic Nebula Orbs
      const orbs = [
        {
          x: cx + Math.sin(t * 0.7) * (w * 0.18),
          y: cy + Math.cos(t * 0.5) * (h * 0.08),
          r: Math.min(w, h) * (0.42 + bass * 0.12),
          color1: isPlaying ? 'rgba(99, 102, 241, 0.28)' : 'rgba(99, 102, 241, 0.10)',
        },
        {
          x: cx - Math.cos(t * 0.6) * (w * 0.2),
          y: cy + Math.sin(t * 0.8) * (h * 0.1),
          r: Math.min(w, h) * (0.36 + bass * 0.1),
          color1: isPlaying ? 'rgba(56, 189, 248, 0.22)' : 'rgba(56, 189, 248, 0.07)',
        },
        {
          x: cx + Math.sin(t * 0.9 + 2) * (w * 0.12),
          y: cy - Math.cos(t * 0.7) * (h * 0.06),
          r: Math.min(w, h) * (0.32 + bass * 0.08),
          color1: isPlaying ? 'rgba(168, 85, 247, 0.22)' : 'rgba(168, 85, 247, 0.07)',
        },
      ];

      for (const orb of orbs) {
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, orb.color1);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Radial Spectrum Ring behind album art
      const baseRadius = Math.min(w, 420) * 0.42 + (isPlaying ? bass * 10 : 0);
      for (let i = 0; i < radialBars; i++) {
        const angle = (i / radialBars) * Math.PI * 2 - Math.PI / 2;
        const target = isPlaying
          ? (Math.sin(t * 3.2 + i * 0.45) * 0.5 + 0.5) * 26 +
            (Math.cos(t * 5.5 - i * 0.3) * 0.5 + 0.5) * 18 * bass
          : 4 + Math.sin(t + i * 0.3) * 2;

        radialHeights[i] += (target - radialHeights[i]) * 0.18;

        const r1 = baseRadius;
        const r2 = baseRadius + radialHeights[i];

        const x1 = cx + Math.cos(angle) * r1;
        const y1 = cy + Math.sin(angle) * r1;
        const x2 = cx + Math.cos(angle) * r2;
        const y2 = cy + Math.sin(angle) * r2;

        ctx.strokeStyle = isPlaying
          ? `rgba(190, 210, 255, ${0.22 + (radialHeights[i] / 44) * 0.45})`
          : 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 3. Flowing Multi-Wave Sine Ribbons
      const waveConfigs = [
        { amp: 24, freq: 0.012, speed: 1.8, yOffset: h * 0.58, color: 'rgba(129, 140, 248, 0.28)' },
        { amp: 18, freq: 0.018, speed: -1.3, yOffset: h * 0.60, color: 'rgba(56, 189, 248, 0.22)' },
        { amp: 14, freq: 0.025, speed: 2.2, yOffset: h * 0.62, color: 'rgba(255, 255, 255, 0.14)' },
      ];

      for (const wc of waveConfigs) {
        ctx.beginPath();
        const dynamicAmp = isPlaying ? wc.amp * (0.7 + bass * 0.9) : wc.amp * 0.25;
        for (let x = 0; x <= w; x += 6) {
          const y =
            wc.yOffset +
            Math.sin(x * wc.freq + t * wc.speed) * dynamicAmp +
            Math.cos(x * wc.freq * 0.5 - t * wc.speed * 0.7) * (dynamicAmp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wc.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // 4. Floating Luminous Particles
      for (const p of particles) {
        p.y -= p.speedY * (isPlaying ? 1.5 + bass * 2.5 : 0.4);
        p.x += p.speedX;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        ctx.fillStyle = `rgba(220, 235, 255, ${isPlaying ? p.alpha * (0.7 + bass * 0.6) : p.alpha * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (isPlaying ? 1 + bass * 0.4 : 1), 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying, playbackRate]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
