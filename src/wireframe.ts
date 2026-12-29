const PHI = (1 + Math.sqrt(5)) / 2;

type V3 = [number, number, number];

const verts: V3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

const edgeLen = 2;
const edges: [number, number][] = [];
for (let i = 0; i < verts.length; i++) {
  for (let j = i + 1; j < verts.length; j++) {
    const d = Math.hypot(
      verts[i][0] - verts[j][0],
      verts[i][1] - verts[j][1],
      verts[i][2] - verts[j][2],
    );
    if (Math.abs(d - edgeLen) < 0.01) edges.push([i, j]);
  }
}

function rotate([x, y, z]: V3, ax: number, ay: number): V3 {
  const cy = Math.cos(ay), sy = Math.sin(ay);
  const cx = Math.cos(ax), sx = Math.sin(ax);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  return [x1, y2, z2];
}

export function startWireframe(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let size = 0;
  let dpr = 1;
  let lastT = 0;
  let g = "255, 176, 0";
  let g2 = "255, 201, 77";
  let glowBlur = 6;

  const readTheme = () => {
    const cs = getComputedStyle(document.documentElement);
    g = cs.getPropertyValue("--g-rgb").trim() || g;
    g2 = cs.getPropertyValue("--g2-rgb").trim() || g2;
    glowBlur = parseFloat(cs.getPropertyValue("--glow-blur")) || 0;
  };
  readTheme();

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
  };

  const draw = (t: number) => {
    lastT = t;
    const speed = reduce.matches ? 0.02 : 0.15;
    const ay = t * 0.001 * speed + 0.6;
    const ax = 0.45 + Math.sin(t * 0.0002 * speed * 4) * 0.1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const c = size / 2;
    const scale = size * 0.17;

    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${g},0.22)`;
    ctx.setLineDash([2, 5]);
    for (const r of [0.46, 0.34]) {
      ctx.beginPath();
      ctx.arc(c, c, size * r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.strokeStyle = `rgba(${g},0.3)`;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const r1 = size * 0.46;
      const r2 = r1 + (i % 6 === 0 ? size * 0.03 : size * 0.014);
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
      ctx.lineTo(c + Math.cos(a) * r2, c + Math.sin(a) * r2);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(c, size * 0.02);
    ctx.lineTo(c, size * 0.98);
    ctx.moveTo(size * 0.02, c);
    ctx.lineTo(size * 0.98, c);
    ctx.strokeStyle = `rgba(${g},0.12)`;
    ctx.stroke();

    const pts = verts.map((v) => {
      const [x, y, z] = rotate(v, ax, ay);
      const p = 1 / (1 - z * 0.05);
      return { x: c + x * scale * p, y: c + y * scale * p, z };
    });

    ctx.lineCap = "round";
    ctx.shadowColor = `rgb(${g})`;
    ctx.shadowBlur = glowBlur;
    for (const [a, b] of edges) {
      const depth = (pts[a].z + pts[b].z) / 2;
      const alpha = 0.35 + ((depth + 2) / 4) * 0.6;
      ctx.strokeStyle = `rgba(${g2},${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(pts[a].x, pts[a].y);
      ctx.lineTo(pts[b].x, pts[b].y);
      ctx.stroke();
    }
    ctx.fillStyle = `rgb(${g2})`;
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  };

  let raf = 0;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  };

  resize();
  new ResizeObserver(() => {
    resize();
    draw(performance.now());
  }).observe(canvas);
  window.addEventListener("themechange", () => {
    readTheme();
    draw(lastT || performance.now());
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else start();
  });
  start();
}
