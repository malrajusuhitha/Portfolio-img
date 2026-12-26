// Cache a pair of turbulent mist textures. Only their position, angle and
// transparency change each frame, so the noise field never runs on scroll.
export function makeMist(seed: number) {
  const size = 288;
  const texture = document.createElement('canvas');
  texture.width = texture.height = size;
  const ctx = texture.getContext('2d')!;
  const pixels = ctx.createImageData(size, size);
  const grid = Float32Array.from({ length: 65536 }, () => {
    seed = Math.imul(seed, 1664525) + 1013904223 | 0;
    return (seed >>> 0) / 4294967296;
  });
  const sample = (x: number, y: number) => grid[(x & 255) + ((y & 255) << 8)];
  const smooth = (x: number) => x * x * (3 - 2 * x);
  function noise(x: number, y: number) {
    const a = Math.floor(x), b = Math.floor(y);
    const u = smooth(x - a), v = smooth(y - b);
    return (sample(a,b) * (1-u) + sample(a+1,b) * u) * (1-v)
      + (sample(a,b+1) * (1-u) + sample(a+1,b+1) * u) * v;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = 2 * x / size - 1, v = 2 * y / size - 1;
      const edge = Math.max(0, 1 - u*u - v*v);
      if (!edge) continue;
      const a = u * 3.2 + 1.6 * noise(2*u, 2*v);
      const b = v * 3.2 + 1.6 * noise(2*u+9, 2*v);
      let n = 0;
      for (let f = 1, amp = .45; f <= 64; f *= 2, amp *= .58) {
        n += amp * noise(a*f, b*f);
      }
      const i = (x + y * size) * 4;
      pixels.data[i] = 255;
      pixels.data[i+1] = 230;
      pixels.data[i+2] = 187;
      pixels.data[i+3] = 255 * Math.pow(edge, 1.8) * Math.pow(Math.max(0, (n - .27) * 1.95), 2);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return texture;
}
