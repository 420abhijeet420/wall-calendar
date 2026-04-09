import React, { useRef, useEffect } from 'react';
import { PALETTES } from '../utils/constants';
import styles from './MonthArtwork.module.css';

export default function MonthArtwork({ month }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const [c1, c2, c3] = PALETTES[month];
    const W = 300, H = 220;

    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, c1 + '55');
    bg.addColorStop(0.5, c2 + '44');
    bg.addColorStop(1, c3 + '66');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Soft radial blobs
    const blobs = [
      { x: 60,  y: 60,  r: 80 },
      { x: 200, y: 80,  r: 70 },
      { x: 140, y: 160, r: 60 },
      { x: 40,  y: 180, r: 50 },
      { x: 270, y: 170, r: 55 },
    ];
    blobs.forEach(({ x, y, r }, i) => {
      const color = i % 2 === 0 ? c1 : c2;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color + 'bb');
      g.addColorStop(1, color + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // White cloud shapes
    ctx.fillStyle = '#ffffff18';
    [[50, 90, 60], [160, 110, 50], [250, 70, 45], [100, 170, 40]].forEach(([cx, cy, cr]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle grid lines
    ctx.strokeStyle = '#ffffff11';
    ctx.lineWidth = 1;
    for (let i = 0; i < W; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, H); ctx.stroke();
    }
    for (let j = 0; j < H; j += 40) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(W, j); ctx.stroke();
    }
  }, [month]);

  return (
    <div className={styles.wrapper}>
      <canvas ref={canvasRef} width={300} height={220} className={styles.canvas} />
    </div>
  );
}
