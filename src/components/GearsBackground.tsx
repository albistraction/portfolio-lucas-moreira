import { useEffect, useRef } from "react";

/**
 * Side-margin background: two clock gear trains, one on each edge, rendered as a
 * 3D point field (extruded gears, lit, perspective) drawn with dots and triangles.
 * Nothing is ever drawn over the central content column.
 */

const CELL = 7; // px per glyph cell
const CONTENT_MAX = 1152; // max-w-6xl
const CONTENT_PAD = 24; // px-6
const GAP = 28; // clear space kept between gears and content
const FADE = 56; // soft edge next to the content column
const FOCAL = 1600;
const LEVELS = 6;

type GearSpec = {
  teeth: number;
  spokes: number;
  /** Mesh with gear `from` at `dir` degrees (right-side frame). */
  from?: number;
  dir?: number;
  /** Share the axle of gear `axle` (compound gear), placed in front of it. */
  axle?: number;
  thick?: number; // in modules
};

const TRAIN: GearSpec[] = [
  { teeth: 26, spokes: 5, thick: 2.8 }, // 0 main wheel
  { teeth: 12, spokes: 0, from: 0, dir: 100, thick: 2.8 }, // 1
  { teeth: 20, spokes: 4, from: 1, dir: 78, thick: 2.8 }, // 2
  { teeth: 15, spokes: 3, from: 0, dir: 262, thick: 2.8 }, // 3
  { teeth: 8, spokes: 0, axle: 2, thick: 2.2 }, // 4 pinion in front of 2
];

type Gear = {
  x: number;
  y: number;
  z: number;
  teeth: number;
  r: number;
  m: number;
  thick: number;
  spokes: number;
  phase: number;
  speed: number;
  layer: number; // 0 back, 1 front
  pts: Float32Array; // x y z nx ny nz kind (0 face, 1 face edge, 2 wall), local
};

/* ---------- geometry ---------- */

const profile = (teeth: number, r: number, m: number, a: number) =>
  r + 0.85 * m * Math.max(-1, Math.min(1, 2.2 * Math.cos(teeth * a)));

function makePoints(teeth: number, r: number, m: number, thick: number, spokes: number, step: number) {
  const out: number[] = [];
  const zf = -thick / 2;
  const zb = thick / 2;
  const hole = Math.max(r * 0.12, m * 0.7);
  const rimIn = r - 1.9 * m;
  const hubOut = Math.max(r * 0.3, hole + 1.3 * m);
  const half = 0.8 * m;
  const sector = spokes ? (2 * Math.PI) / spokes : 0;

  const onSpoke = (a: number, d: number) => {
    const beta = Math.round(a / sector) * sector;
    return Math.cos(a - beta) > 0 && Math.abs(d * Math.sin(a - beta)) < half;
  };

  const inside = (x: number, y: number) => {
    const d = Math.hypot(x, y);
    const a = Math.atan2(y, x);
    if (d > profile(teeth, r, m, a) || d < hole) return false;
    if (!spokes || d > rimIn || d < hubOut) return true;
    return onSpoke(a, d);
  };

  const wall = (x: number, y: number, nx: number, ny: number) => {
    for (let z = zf; z <= zb + 0.01; z += step) out.push(x, y, z, nx, ny, 0, 2);
  };

  // Front and back faces.
  const R = r + m;
  for (let y = -R; y <= R; y += step) {
    for (let x = -R; x <= R; x += step) {
      if (!inside(x, y)) continue;
      const e = step * 1.3;
      const kind = inside(x + e, y) && inside(x - e, y) && inside(x, y + e) && inside(x, y - e) ? 0 : 1;
      out.push(x, y, zf, 0, 0, -1, kind);
      out.push(x, y, zb, 0, 0, 1, kind);
    }
  }

  // Outer tooth outline, walked by arc length so the flanks stay dense.
  {
    let acc = step;
    let px = profile(teeth, r, m, 0);
    let py = 0;
    const da = 0.0008;
    for (let a = da; a <= Math.PI * 2 + da; a += da) {
      const rr = profile(teeth, r, m, a);
      const x = rr * Math.cos(a);
      const y = rr * Math.sin(a);
      const seg = Math.hypot(x - px, y - py);
      acc += seg;
      if (acc >= step && seg > 0) {
        acc = 0;
        let nx = (y - py) / seg;
        let ny = -(x - px) / seg;
        if (nx * x + ny * y < 0) {
          nx = -nx;
          ny = -ny;
        }
        wall(x, y, nx, ny);
      }
      px = x;
      py = y;
    }
  }

  const circle = (rad: number, outward: boolean, skipSpokes: boolean) => {
    const n = Math.max(12, Math.ceil((2 * Math.PI * rad) / step));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      if (skipSpokes && spokes && onSpoke(a, rad)) continue;
      const c = Math.cos(a);
      const s = Math.sin(a);
      wall(rad * c, rad * s, outward ? c : -c, outward ? s : -s);
    }
  };

  circle(hole, false, false);
  if (spokes) {
    circle(rimIn, false, true);
    circle(hubOut, true, true);
    for (let k = 0; k < spokes; k++) {
      const b = k * sector;
      const c = Math.cos(b);
      const s = Math.sin(b);
      for (let rho = hubOut; rho <= rimIn; rho += step) {
        for (const side of [-1, 1]) {
          wall(rho * c - side * half * s, rho * s + side * half * c, -side * s, side * c);
        }
      }
    }
  }

  return new Float32Array(out);
}

function buildTrain(m: number, mirror: boolean, step: number): Gear[] {
  const gears: Gear[] = [];
  for (const spec of TRAIN) {
    const r = (m * spec.teeth) / 2;
    const thick = (spec.thick ?? 2.4) * m;
    let g: Omit<Gear, "pts" | "layer">;
    if (spec.axle !== undefined) {
      const p = gears[spec.axle];
      g = {
        x: p.x,
        y: p.y,
        z: p.z - p.thick / 2 - thick / 2 - m * 0.6,
        teeth: spec.teeth, r, m, thick, spokes: spec.spokes,
        phase: 0.3,
        speed: p.speed,
      };
    } else if (spec.from !== undefined) {
      const a = gears[spec.from];
      const deg = mirror ? 180 - (spec.dir ?? 0) : (spec.dir ?? 0);
      const phi = (deg * Math.PI) / 180;
      const dist = a.r + r;
      g = {
        x: a.x + Math.cos(phi) * dist,
        y: a.y + Math.sin(phi) * dist,
        z: a.z,
        teeth: spec.teeth, r, m, thick, spokes: spec.spokes,
        // A tooth of `a` lands in a gap of this gear at the contact point.
        phase: phi + Math.PI + Math.PI / spec.teeth + (a.teeth / spec.teeth) * (phi - a.phase),
        speed: -a.speed * (a.teeth / spec.teeth),
      };
    } else {
      g = {
        x: 0, y: 0, z: 0,
        teeth: spec.teeth, r, m, thick, spokes: spec.spokes,
        phase: 0,
        speed: mirror ? -0.16 : 0.16,
      };
    }
    const layer = spec.axle !== undefined || (spec.from !== undefined && gears[spec.from].layer === 1) ? 1 : 0;
    gears.push({ ...g, layer, pts: makePoints(spec.teeth, r, m, thick, spec.spokes, step) });
  }
  return gears;
}

/* ---------- glyph sprites: dots for shadow, triangles for light ---------- */

function makeSprites(dpr: number) {
  const tones = ["#4a4a4d", "#606064", "#7c7c80", "#9d9da1", "#c4c4c8", "#ececee"];
  return tones.map((tone, level) => {
    const c = document.createElement("canvas");
    c.width = c.height = Math.ceil(CELL * dpr);
    const g = c.getContext("2d")!;
    g.scale(dpr, dpr);
    g.fillStyle = tone;
    const mid = CELL / 2;
    g.beginPath();
    if (level < 3) {
      g.arc(mid, mid, 0.55 + level * 0.35, 0, Math.PI * 2);
    } else {
      const s = 2.6 + (level - 3) * 1.25;
      g.moveTo(mid, mid - s * 0.62);
      g.lineTo(mid + s * 0.6, mid + s * 0.42);
      g.lineTo(mid - s * 0.6, mid + s * 0.42);
      g.closePath();
    }
    g.fill();
    return c;
  });
}

/* ---------- component ---------- */

type Side = {
  gears: Gear[];
  mirror: boolean;
  ox: number; // screen position of the pivot
  oy: number;
  px: number; // pivot in train space
  py: number;
};

const GearsBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0;
    let leftLimit = 0, rightLimit = 0;
    let sides: Side[] = [];
    let sprites: HTMLCanvasElement[] = [];
    let zbuf = new Float32Array(0);
    let bbuf = new Float32Array(0);
    let raf = 0;
    let last = 0;
    let scrollTurn = 0;
    const t0 = performance.now();

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      zbuf = new Float32Array(cols * rows);
      bbuf = new Float32Array(cols * rows);
      sprites = makeSprites(dpr);

      const contentW = Math.min(w - CONTENT_PAD * 2, CONTENT_MAX);
      const margin = (w - contentW) / 2;
      leftLimit = margin - GAP;
      rightLimit = w - margin + GAP;
      sides = [];
      if (leftLimit < 48) return; // no room on the sides: draw nothing

      const m = Math.max(9, Math.min(22, h / 64));
      const step = CELL * 0.62;

      for (const mirror of [false, true]) {
        const gears = buildTrain(m, mirror, step);
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const g of gears) {
          minX = Math.min(minX, g.x - g.r - m);
          maxX = Math.max(maxX, g.x + g.r + m);
          minY = Math.min(minY, g.y - g.r - m);
          maxY = Math.max(maxY, g.y + g.r + m);
        }
        const halfW = (maxX - minX) / 2;
        // mirror=false is the right-hand train; its inner edge sits at the content limit.
        const ox = mirror ? leftLimit - halfW * 0.92 : rightLimit + halfW * 0.92;
        sides.push({ gears, mirror, ox, oy: h * 0.5, px: (minX + maxX) / 2, py: (minY + maxY) / 2 });
      }
    };

    const draw = (now: number) => {
      const t = (reduceMotion ? 0 : (now - t0) / 1000) + scrollTurn;
      ctx.clearRect(0, 0, w, h);
      if (!sides.length) return;
      zbuf.fill(Infinity);
      bbuf.fill(0);

      for (const side of sides) {
        const dir = side.mirror ? -1 : 1;
        const yaw = dir * (0.55 + 0.07 * Math.sin(t * 0.21));
        const pitch = 0.2 + 0.06 * Math.sin(t * 0.17 + (side.mirror ? 1.7 : 0));
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        // Light from the page center, slightly above and in front.
        let lx = -dir * 0.75, ly = -0.55, lz = -0.38;
        const ll = Math.hypot(lx, ly, lz);
        lx /= ll; ly /= ll; lz /= ll;

        for (const g of side.gears) {
          const th = g.phase + g.speed * t;
          const c = Math.cos(th), s = Math.sin(th);
          const gx = g.x - side.px, gy = g.y - side.py, gz = g.z;
          const P = g.pts;
          const tone = g.layer === 1 ? 1 : 0.88;
          for (let i = 0; i < P.length; i += 7) {
            const x1 = P[i] * c - P[i + 1] * s + gx;
            const y1 = P[i] * s + P[i + 1] * c + gy;
            const z1 = P[i + 2] + gz;
            const nx1 = P[i + 3] * c - P[i + 4] * s;
            const ny1 = P[i + 3] * s + P[i + 4] * c;
            const nz1 = P[i + 5];
            const x2 = x1 * cy + z1 * sy;
            const z2 = -x1 * sy + z1 * cy;
            const y3 = y1 * cp - z2 * sp;
            const z3 = y1 * sp + z2 * cp;
            const nx2 = nx1 * cy + nz1 * sy;
            const nz2 = -nx1 * sy + nz1 * cy;
            const ny3 = ny1 * cp - nz2 * sp;
            const nz3 = ny1 * sp + nz2 * cp;
            if (nz3 > 0.08) continue; // facing away

            const k = FOCAL / (FOCAL + z3);
            const sx = side.ox + x2 * k;
            const syy = side.oy + y3 * k;
            if (sx < 0 || sx >= w || syy < 0 || syy >= h) continue;
            if (sx > leftLimit && sx < rightLimit) continue; // never under the content

            const idx = ((syy / CELL) | 0) * cols + ((sx / CELL) | 0);
            if (z3 >= zbuf[idx]) continue;
            zbuf[idx] = z3;
            const diff = Math.max(0, nx2 * lx + ny3 * ly + nz3 * lz);
            const kind = P[i + 6];
            // Flat faces read as dots; rims and lit walls become triangles.
            const lit =
              kind === 0 ? 0.16 + 0.3 * diff : kind === 1 ? 0.58 + 0.42 * diff : 0.14 + 0.86 * diff;
            bbuf[idx] = Math.min(1, lit * tone);
          }
        }
      }

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col;
          if (zbuf[idx] === Infinity) continue;
          const x = col * CELL;
          // Soften toward the content column.
          const dist = x < w / 2 ? leftLimit - (x + CELL) : x - rightLimit;
          const fade = Math.max(0, Math.min(1, dist / FADE));
          const b = bbuf[idx] * (0.35 + 0.65 * fade);
          const level = Math.min(LEVELS - 1, (b * LEVELS) | 0);
          ctx.drawImage(sprites[level], x, row * CELL, CELL, CELL);
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / 30) return;
      last = now;
      draw(now);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (!reduceMotion && !document.hidden && sides.length) raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      layout();
      draw(performance.now());
      start();
    };
    const onScroll = () => {
      // Scrolling turns the train a little further.
      scrollTurn = window.scrollY * 0.004;
      if (reduceMotion) draw(performance.now());
    };

    layout();
    draw(performance.now());
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10" aria-hidden />;
};

export default GearsBackground;
