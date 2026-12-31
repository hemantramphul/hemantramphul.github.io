// Project viewer: channel tabs, prev/next arrows, swipe and arrow keys. Also draws the
// crack-segmentation illustration for the project that has no screenshot.
import { THEME_EVENT } from "./strings";

const viewer = document.getElementById("viewer");

if (viewer) {
  const tabs = [...viewer.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const slides = [...viewer.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const tablist = viewer.querySelector<HTMLElement>('[role="tablist"]')!;
  let index = 0;

  const show = (i: number, focusTab = false) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((slide, k) => slide.toggleAttribute("data-active", k === index));
    tabs.forEach((tab, k) => {
      const on = k === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    const tab = tabs[index];
    if (focusTab) tab.focus({ preventScroll: true });
    // Keep the active tab visible when the strip scrolls sideways (phones), without moving the page.
    if (tablist.scrollWidth > tablist.clientWidth) tablist.scrollTo({ left: tab.offsetLeft - 8, behavior: "smooth" });
    const art = slides[index].querySelector<HTMLCanvasElement>(".crack-art");
    if (art) drawCrack(art);
  };

  tabs.forEach((tab, k) => tab.addEventListener("click", () => show(k)));
  viewer.querySelectorAll<HTMLButtonElement>(".arrow").forEach((button) =>
    button.addEventListener("click", () => show(index + Number(button.dataset.step))),
  );
  tablist.addEventListener("keydown", (e) => {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: slides.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    show(keys[e.key], true);
  });

  // Thumbnails switch between a project's screenshots.
  viewer.querySelectorAll<HTMLElement>(".frame-thumbs").forEach((strip) => {
    const media = strip.closest(".slide-media")!;
    const frames = [...media.querySelectorAll<HTMLElement>(".frame")];
    const buttons = [...strip.querySelectorAll<HTMLButtonElement>("button")];
    buttons.forEach((button, k) =>
      button.addEventListener("click", (e) => {
        e.stopPropagation();
        frames.forEach((frame, j) => frame.toggleAttribute("data-shown", j === k));
        buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === k)));
      }),
    );
  });

  // Swipe left/right on the image.
  viewer.querySelectorAll<HTMLElement>(".slide-media").forEach((media) => {
    let startX = 0;
    let startY = 0;
    media.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
      startY = e.clientY;
    });
    media.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    });
  });

  /* Crack illustration: concrete texture, a crack, its segmentation mask and a detection box. */
  function drawCrack(canvas: HTMLCanvasElement) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(document.documentElement);
    const v = (name: string) => cs.getPropertyValue(name).trim();

    let seed = 11;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    ctx.fillStyle = v("--panel");
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = v("--muted");
    for (let i = 0; i < 2600; i++) {
      ctx.globalAlpha = 0.06 + rand() * 0.18;
      const s = 0.6 + rand() * 1.8;
      ctx.fillRect(rand() * w, rand() * h, s, s);
    }

    // Main crack: a jittered walk from top to bottom, plus two short branches.
    const path: [number, number][] = [];
    let x = w * 0.38;
    for (let y = -10; y <= h + 10; y += 7) {
      x += (rand() - 0.45) * 9;
      path.push([x, y]);
    }
    const branches: [number, number][][] = [];
    for (const at of [0.35, 0.62]) {
      const [bx, by] = path[Math.floor(path.length * at)];
      const branch: [number, number][] = [[bx, by]];
      let px = bx, py = by;
      for (let k = 0; k < 9; k++) {
        px += 7 + rand() * 5;
        py += (rand() - 0.3) * 7;
        branch.push([px, py]);
      }
      branches.push(branch);
    }
    const stroke = (pts: [number, number][]) => {
      ctx.beginPath();
      pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.stroke();
    };

    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = v("--signal");
    ctx.lineWidth = 16;
    stroke(path);
    branches.forEach(stroke);

    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = v("--fg");
    ctx.lineWidth = 2.2;
    stroke(path);
    ctx.lineWidth = 1.4;
    branches.forEach(stroke);

    // Bounding box and label.
    const all = [...path, ...branches.flat()].filter(([, py]) => py >= 0 && py <= h);
    const xs = all.map(([px]) => px);
    const x0 = Math.max(6, Math.min(...xs) - 18), x1 = Math.min(w - 6, Math.max(...xs) + 18);
    const y0 = 34, y1 = h - 12;
    ctx.globalAlpha = 1;
    ctx.strokeStyle = v("--signal");
    ctx.lineWidth = 2;
    ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const label = "crack 0.88";
    ctx.font = `600 12px ${v("--font-mono")}`;
    const tw = ctx.measureText(label).width + 10;
    ctx.fillStyle = v("--signal");
    ctx.fillRect(x0 - 1, y0 - 20, tw, 20);
    ctx.fillStyle = v("--on-signal");
    ctx.fillText(label, x0 + 4, y0 - 6);
  }

  const redrawArt = () => viewer.querySelectorAll<HTMLCanvasElement>(".slide[data-active] .crack-art").forEach(drawCrack);
  new ResizeObserver(redrawArt).observe(viewer);
  document.addEventListener(THEME_EVENT, redrawArt);
  document.fonts?.ready.then(redrawArt);
}
