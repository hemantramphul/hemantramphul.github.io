// Animated LiDAR scan of a pipe interior: a sweep reveals the point cloud and flags one wall anomaly.
import { THEME_EVENT } from "./strings";

const canvas = document.getElementById("lidar") as HTMLCanvasElement | null;
const ptsOut = document.getElementById("pts");

if (canvas && ptsOut) {
  const ctx = canvas.getContext("2d")!;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = 3.2; // pipe length
  const R = 1; // pipe radius
  const SCAN_MS = 6500;
  const HOLD_MS = 2200;

  // Seeded random so the cloud looks the same on every visit.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  type Point = [x: number, y: number, z: number, anomaly: 0 | 1];
  const points: Point[] = [];
  for (let i = 0; i <= 14; i++) {
    const x = -L / 2 + (i * L) / 14;
    for (let k = 0; k < 96; k++) {
      const a = (k / 96) * Math.PI * 2;
      points.push([x, Math.cos(a) * R, Math.sin(a) * R, 0]);
    }
  }
  for (let i = 0; i < 1500; i++) {
    const x = -L / 2 + rand() * L;
    const a = rand() * Math.PI * 2;
    const r = R * (0.985 + rand() * 0.03);
    points.push([x, Math.cos(a) * r, Math.sin(a) * r, 0]);
  }
  const floorY = -0.74;
  const half = Math.sqrt(R * R - floorY * floorY);
  for (let i = 0; i <= 30; i++) {
    for (let j = 0; j <= 9; j++) points.push([-L / 2 + (i * L) / 30, floorY, -half + (j * 2 * half) / 9, 0]);
  }
  const anomaly: Point[] = [];
  for (let i = 0; i < 70; i++) {
    const x = 0.55 + (rand() - 0.5) * 0.36;
    const a = 0.95 + (rand() - 0.5) * 0.38;
    const p: Point = [x, Math.cos(a) * R * 0.99, Math.sin(a) * R * 0.99, 1];
    points.push(p);
    anomaly.push(p);
  }
  const anomalyMaxX = Math.max(...anomaly.map((p) => p[0]));

  let width = 0;
  let height = 0;
  let dpr = 1;
  let colors = { accent: "", signal: "", onSignal: "", muted: "", mono: "" };
  let running = false;
  let onScreen = true;
  let raf = 0;
  let lastCount = -1;
  // Start mid-scan so the first frame already shows a partly scanned pipe.
  const start = performance.now() - SCAN_MS * 0.55;

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string) => cs.getPropertyValue(name).trim();
    colors = { accent: v("--accent"), signal: v("--signal"), onSignal: v("--on-signal"), muted: v("--muted"), mono: v("--font-mono") };
    if (!running) draw(SCAN_MS + 1);
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (!running) draw(SCAN_MS + 1);
  };

  function draw(t: number) {
    if (!width) return;
    const phase = t % (SCAN_MS + HOLD_MS);
    const sweep = phase < SCAN_MS ? -L / 2 - 0.15 + (phase / SCAN_MS) * (L + 0.3) : L;
    const yaw = reduceMotion ? -0.55 : -0.55 + Math.sin(t * 0.00018) * 0.3;
    const pitch = 0.36;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const focal = Math.min(width * 1.15, height * 1.75);
    const dist = 4.4;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    let scanned = 0;
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;

    for (const p of points) {
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y1 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const s = focal / (dist - z2);
      const px = width / 2 + x1 * s;
      const py = height / 2 - y1 * s + height * 0.04;
      const depth = (z2 + 1.8) / 3.6;
      const behind = sweep - p[0];

      if (behind < 0) {
        ctx.globalAlpha = 0.16 + depth * 0.22;
        ctx.fillStyle = colors.muted;
      } else if (behind < 0.07) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.signal;
        scanned++;
      } else {
        scanned++;
        ctx.globalAlpha = p[3] ? 0.95 : 0.28 + depth * 0.62;
        ctx.fillStyle = p[3] ? colors.signal : colors.accent;
      }
      const size = 1.1 + depth * 0.9;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
      if (p[3] && behind >= 0) {
        bx0 = Math.min(bx0, px); by0 = Math.min(by0, py);
        bx1 = Math.max(bx1, px); by1 = Math.max(by1, py);
      }
    }

    ctx.globalAlpha = 1;
    if (sweep > anomalyMaxX + 0.05 && bx1 > bx0) {
      const pad = 6;
      ctx.strokeStyle = colors.signal;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(bx0 - pad, by0 - pad, bx1 - bx0 + pad * 2, by1 - by0 + pad * 2);
      const label = "anomaly 0.91";
      ctx.font = `600 10px ${colors.mono || "monospace"}`;
      const tw = ctx.measureText(label).width + 8;
      ctx.fillStyle = colors.signal;
      ctx.fillRect(bx0 - pad, by0 - pad - 15, tw, 15);
      ctx.fillStyle = colors.onSignal;
      ctx.fillText(label, bx0 - pad + 4, by0 - pad - 4);
    }
    if (scanned !== lastCount) {
      lastCount = scanned;
      ptsOut!.textContent = scanned.toLocaleString("en-US");
    }
  }

  const loop = (now: number) => {
    if (!running) return;
    draw(now - start);
    raf = requestAnimationFrame(loop);
  };

  const updateRunning = () => {
    const shouldRun = onScreen && !reduceMotion && document.visibilityState === "visible";
    if (shouldRun === running) return;
    running = shouldRun;
    if (running) raf = requestAnimationFrame(loop);
    else cancelAnimationFrame(raf);
  };

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    onScreen = entries[0].isIntersecting;
    updateRunning();
  }).observe(canvas);
  document.addEventListener("visibilitychange", updateRunning);
  document.addEventListener(THEME_EVENT, readColors);
  readColors();
  resize();
  updateRunning();
  document.fonts?.ready.then(readColors);
}
