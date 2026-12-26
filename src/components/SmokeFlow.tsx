import { useEffect, useRef } from 'react';
import { useMotionPreference } from './useMotionPreference';
import { makeMist } from './mistTexture';
import fragment from './smoke.glsl?raw';

const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`;

function createFlow(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    antialias: false, depth: false, stencil: false, alpha: false, powerPreference: 'low-power',
  });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return;
  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const clock = uniform('time'), delta = uniform('dt'), offset = uniform('scroll');
  const shift = uniform('shift'), display = uniform('display'), init = uniform('initialize');
  const noise = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, noise);
  const grid = new Uint8Array(256*256*2);
  let seed = 75;
  for (let i = 0; i < grid.length; i++) {
    seed = (Math.imul(1664525,seed) + 1013904223) | 0;
    grid[i] = seed >>> 24;
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,256,256,0,gl.RG,gl.UNSIGNED_BYTE,grid);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.uniform1i(uniform('turbulence'),0);
  gl.uniform1i(uniform('previous'),1);
  gl.activeTexture(gl.TEXTURE1);
  const buffers = [0,1].map(() => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const target = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
    return { texture, target };
  });
  let index = 0, fresh = true, lastScroll = 0;
  return {
    resize(width: number, height: number) {
      const scale = Math.min(1.2, Math.sqrt(540000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform1f(uniform('aspect'), width / height);
      for (const { texture } of buffers) {
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,canvas.width,canvas.height,0,gl.RG,gl.HALF_FLOAT,null);
      }
      fresh = true;
    },
    paint(time: number, dt: number, scroll: number) {
      gl.uniform1f(clock,time);
      gl.uniform1f(delta,dt);
      gl.uniform1f(offset,scroll);
      gl.uniform1f(shift,scroll-lastScroll);
      lastScroll = scroll;
      gl.uniform1i(init,fresh ? 1 : 0);
      gl.uniform1i(display,0);
      gl.bindTexture(gl.TEXTURE_2D,buffers[index].texture);
      index = 1 - index;
      gl.bindFramebuffer(gl.FRAMEBUFFER,buffers[index].target);
      gl.drawArrays(gl.TRIANGLES,0,3);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      gl.bindTexture(gl.TEXTURE_2D,buffers[index].texture);
      gl.uniform1i(display,1);
      gl.drawArrays(gl.TRIANGLES,0,3);
      fresh = false;
    },
    dispose() {
      for (const buffer of buffers) {
        gl.deleteFramebuffer(buffer.target);
        gl.deleteTexture(buffer.texture);
      }
      gl.deleteTexture(noise);
      gl.deleteProgram(program);
    },
  };
}

// Browsers without floating point render targets still have a full-height effect.
function createFallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const mist = [makeMist(93), makeMist(48)];
  return {
    resize(w: number, h: number) {
      canvas.width = Math.round(w*.55);
      canvas.height = Math.round(h*.55);
    },
    paint(t: number, _dt: number, scroll: number) {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0,0,w,h);
      for (let i=0;i<34;i++) {
        const a = (t * (.029+.005*(i%3)) + i*.618 + scroll*.6) % 1;
        const x = w*((i*.3819)%1) + h*(.11*Math.sin(t*.24+i)+.09*Math.sin(a*7+i));
        const y = h*(1.26-1.52*a);
        const r = Math.min(w,h)*(.32+.27*a);
        ctx.save();
        ctx.translate(x,y);
        ctx.rotate(t*.16+i);
        ctx.scale(.83+.22*Math.cos(t*.4+i),1.22);
        ctx.globalAlpha = .135*Math.sin(Math.PI*a);
        ctx.drawImage(mist[i%2],-r,-r,2*r,2*r);
        ctx.restore();
      }
    },
    dispose() {},
  };
}

export function SmokeFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let canvas = document.createElement('canvas');
    const gpu = createFlow(canvas);
    if (!gpu) canvas = document.createElement('canvas');
    const flow = gpu ?? createFallback(canvas);
    host.append(canvas);
    let frame = 0, last = 0, time = 0, scroll = 0;
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now-last < 32) return;
      const dt = Math.min(.08,(now-last)*.001);
      time += dt * 1.35;
      last = now;
      // Give the air some inertia instead of locking its position to a scroll event.
      scroll += (window.scrollY / innerHeight * .14 - scroll) * (1 - Math.exp(-dt*3.2));
      flow.paint(time,dt * 1.35,scroll);
    }
    const resize = () => {
      if (!host.clientWidth || !host.clientHeight) return;
      flow.resize(host.clientWidth,host.clientHeight);
      flow.paint(time,0,scroll);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    if (!reduced) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      flow.dispose();
      canvas.remove();
    };
  }, [reduced]);
  return <div ref={ref} aria-hidden="true" className="smoke-flow" />;
}

