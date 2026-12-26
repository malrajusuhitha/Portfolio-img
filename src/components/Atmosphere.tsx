import { makeMist } from './mistTexture';
import { useMotionPreference } from './useMotionPreference';
import { useEffect, useRef } from 'react';

let mist: HTMLCanvasElement[] | undefined;

export function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useMotionPreference();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const textures = mist ??= [makeMist(73), makeMist(129)];
    let raf = 0, previous = -100;
    const start = performance.now();
    const paint = (now: number) => {
      if (!reduce) raf = requestAnimationFrame(paint);
      if (now - previous < 1000 / 30) return;
      previous = now;
      const t = (now - start) * .001;
      ctx.clearRect(0, 0, 1120, 770);
      // Portrait bounds in these coordinates are x=417..703 and y=130..630.
      // A sparse column moves through the beam to the right of the face.
      for (let i = 0; i < 14; i++) {
        const phase = (t * .048 + i / 14) % 1;
        const y = 654 - phase * 640;
        const x = 643 + phase * 175 + Math.sin(i*4 + t*.38) * 47;
        const radius = 165 - 54 * phase + 30 * Math.cos(i*2);
        ctx.setTransform(1, 0, 0, 1, x, y);
        ctx.rotate(i + Math.sin(t*.23 + i) * .52);
        ctx.globalAlpha = Math.sin(phase * Math.PI) * .24;
        ctx.drawImage(textures[i%2], -radius, -radius, 2*radius, 2*radius);
      }
      // Lower, flatter layers of fog drift at different speeds over the floor.
      for (let i = 0; i < 17; i++) {
        const phase = (i / 17 + t * .032) % 1;
        const x = 130 + phase * 895;
        const y = 589 + 29 * Math.sin(i * 2.4 + t * .35);
        const radius = 182 + 66 * Math.cos(i * 4.3);
        ctx.setTransform(1, 0, 0, .27 + .18 * Math.cos(i), x, y);
        ctx.rotate(t * .09 + i);
        ctx.globalAlpha = Math.sin(phase * Math.PI) * .17;
        ctx.drawImage(textures[i%2], -radius, -radius, radius*2, radius*2);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let i = 1; i <= 42; i++) {
        const phase = (i * .618 + t * .04) % 1;
        const x = 681 + 104*Math.sin(i*17) + phase * 123 + 8*Math.sin(i + t);
        const y = 597 - phase*532;
        ctx.fillStyle = '#ffdf99';
        ctx.globalAlpha = .56 * Math.sin(phase * Math.PI) ** 2 * (.6 + .4*Math.sin(t*1.5+i));
        ctx.beginPath();
        ctx.arc(x, y, .48 + (i % 6) * .14, 0, 2*Math.PI);
        ctx.fill();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) paint(performance.now());
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="studio-air pointer-events-none" aria-hidden="true">
      <div className="studio-beam atmo-beam" />
      <div className="studio-floor" />
      <canvas ref={ref} width="1120" height="770" />
    </div>
  );
}
