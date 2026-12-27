import { useEffect, useRef } from "react";

const LINK_DISTANCE = 150;
const REPULSE_DISTANCE = 100;
const AREA_PER_PARTICLE = 8000;
const START_DELAY = 5000;

/** Drifting, linked triangles that fill the parent element and flee the cursor. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const mouse = { x: -Infinity, y: -Infinity };
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      particles = Array.from({ length: Math.round((width * height) / AREA_PER_PARTICLE) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 180,
        vy: (Math.random() - 0.5) * 180,
        r: 0.5 + Math.random() * 1.5,
      }));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgb(255 255 255 / 0.5)";
      ctx.lineWidth = 3.5;
      particles.forEach((p, i) => {
        p.x = (p.x + p.vx * dt + width) % width;
        p.y = (p.y + p.vy * dt + height) % height;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < REPULSE_DISTANCE) {
          p.x = mouse.x + (dx / distance) * REPULSE_DISTANCE;
          p.y = mouse.y + (dy / distance) * REPULSE_DISTANCE;
        }
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.r);
        ctx.lineTo(p.x + p.r, p.y + p.r);
        ctx.lineTo(p.x - p.r, p.y + p.r);
        ctx.fill();
        for (const q of particles.slice(i + 1)) {
          const gap = Math.hypot(p.x - q.x, p.y - q.y);
          if (gap > LINK_DISTANCE) continue;
          ctx.strokeStyle = `rgb(255 255 255 / ${0.15 * (1 - gap / LINK_DISTANCE)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      });
      frame = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const timer = setTimeout(() => {
      canvas.hidden = false;
      resize();
      addEventListener("resize", resize);
      addEventListener("mousemove", onMouseMove);
      frame = requestAnimationFrame(draw);
    }, START_DELAY);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={ref} hidden className="absolute inset-0 size-full animate-[appear_1.4s]" />;
}
