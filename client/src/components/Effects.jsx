import { useEffect, useRef } from 'react';

const COLORS = ['#ff6a2b', '#111111', '#ffd23f', '#4f8cff', '#35c46a'];
const pickColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

// Decorative background: floating pixel blocks near the page edges and a
// pixel trail behind the mouse. Disabled when the user prefers reduced motion.
export default function Effects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let width;
    let height;
    let frameId;
    let mouse = null;
    let trail = [];
    let blocks = [];

    function resize() {
      width = canvas.width = innerWidth;
      height = canvas.height = innerHeight;
    }

    function createBlocks() {
      const count = innerWidth < 700 ? 10 : 26;
      return Array.from({ length: count }, (_, index) => ({
        // Keep most blocks near the side edges so the text stays readable.
        x: (index % 2 ? Math.random() * 0.14 : 0.86 + Math.random() * 0.14) * width,
        y: Math.random() * height,
        size: 6 + Math.random() * 14,
        angle: Math.random() * 6.28,
        spin: (Math.random() - 0.5) * 0.01,
        speed: 0.15 + Math.random() * 0.35,
        color: pickColor(),
      }));
    }

    function handlePointerMove(event) {
      if (event.pointerType !== 'mouse') return;
      mouse = { x: event.clientX, y: event.clientY };
      trail.push({
        x: event.clientX + (Math.random() - 0.5) * 24,
        y: event.clientY + (Math.random() - 0.5) * 24,
        size: 4 + Math.random() * 7,
        life: 1,
        color: pickColor(),
      });
      if (trail.length > 40) trail.shift();
    }

    function handlePointerLeave() {
      mouse = null;
    }

    function drawBlocks() {
      for (const block of blocks) {
        block.y -= block.speed;
        block.angle += block.spin;
        if (block.y < -30) block.y = height + 30;

        ctx.save();
        ctx.translate(block.x, block.y);
        ctx.rotate(block.angle);
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#111'; // hard shadow
        ctx.fillRect(-block.size / 2 + 3, -block.size / 2 + 3, block.size, block.size);
        ctx.fillStyle = block.color;
        ctx.fillRect(-block.size / 2, -block.size / 2, block.size, block.size);
        ctx.restore();
      }
    }

    function drawTrail() {
      trail = trail.filter((pixel) => (pixel.life -= 0.03) > 0);
      for (const pixel of trail) {
        ctx.globalAlpha = pixel.life;
        ctx.fillStyle = pixel.color;
        ctx.fillRect(pixel.x, pixel.y, pixel.size * pixel.life, pixel.size * pixel.life);
      }

      if (mouse) {
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = '#ff6a2b';
        ctx.lineWidth = 2;
        ctx.strokeRect(mouse.x - 16, mouse.y - 16, 32, 32);
      }
      ctx.globalAlpha = 1;
    }

    function draw() {
      frameId = requestAnimationFrame(draw);
      if (document.hidden) return;
      ctx.clearRect(0, 0, width, height);
      drawBlocks();
      drawTrail();
    }

    function start() {
      resize();
      blocks = createBlocks();
      draw();

      addEventListener('resize', resize);
      addEventListener('pointermove', handlePointerMove);
      document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    }

    // Wait for idle time so decorative animation never blocks first paint.
    let idleId;
    if ('requestIdleCallback' in window) idleId = requestIdleCallback(start, { timeout: 1500 });
    else idleId = setTimeout(start, 250);

    return () => {
      if ('requestIdleCallback' in window) cancelIdleCallback(idleId);
      clearTimeout(idleId);
      cancelAnimationFrame(frameId);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />;
}
