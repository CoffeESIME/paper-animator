export const lerp = (a, b, t) => a + (b - a) * t;

export const cubicBezier = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
};

// Simple 1D Perlin-like noise for organic movement
export const noise = (x) => {
  const i = Math.floor(x);
  const f = x - i;
  const w = f * f * (3 - 2 * f);
  
  const rand = (n) => Math.sin(n * 12.9898 + 78.233) * 43758.5453 - Math.floor(Math.sin(n * 12.9898 + 78.233) * 43758.5453);
  
  return lerp(rand(i), rand(i + 1), w);
};

export const getDistance = (p1, p2) => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};
