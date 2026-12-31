// In-browser object detection with TensorFlow.js + COCO-SSD: sample photo, uploads and webcam.
// The libraries and the model (about 18 MB) load only when the demo is first used or scrolled into view.
import { S, THEME_EVENT } from "./strings";

const TF_URL = "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js";
const COCO_URL = "https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js";

interface Prediction {
  bbox: [number, number, number, number];
  class: string;
  score: number;
}
interface Detector {
  detect(input: HTMLImageElement | HTMLVideoElement, maxBoxes?: number, minScore?: number): Promise<Prediction[]>;
}
type Source = HTMLImageElement | HTMLVideoElement;

const stage = document.getElementById("stage");
const canvas = document.getElementById("det-canvas") as HTMLCanvasElement | null;

if (stage && canvas) {
  const ctx = canvas.getContext("2d")!;
  const video = document.getElementById("det-video") as HTMLVideoElement;
  const sample = document.getElementById("sample-img") as HTMLImageElement;
  const caption = document.getElementById("det-caption")!;
  const statusEl = document.getElementById("det-status")!;
  const timeEl = document.getElementById("m-time")!;
  const countEl = document.getElementById("m-count")!;
  const listEl = document.getElementById("dets")!;
  const camButton = document.getElementById("cam-toggle") as HTMLButtonElement;
  const fileInput = document.getElementById("det-file") as HTMLInputElement;

  let modelPromise: Promise<Detector> | null = null;
  let warmed = false;
  let busy = false;
  let camStream: MediaStream | null = null;
  let camOn = false;
  // The last still image shown, so it can be restored after the webcam stops or the theme changes.
  let still: { img: HTMLImageElement; preds: Prediction[]; caption: string } | null = null;

  const setStatus = (state: string) => {
    statusEl.dataset.state = state;
    statusEl.textContent = S.st[state] || "";
  };

  const loadScript = (src: string) =>
    new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Could not load ${src}`));
      document.head.appendChild(s);
    });

  const getModel = () => {
    if (!modelPromise) {
      modelPromise = (async () => {
        setStatus("loading");
        const w = window as any;
        if (!w.tf) await loadScript(TF_URL);
        if (!w.cocoSsd) await loadScript(COCO_URL);
        await w.tf.ready();
        return (await w.cocoSsd.load({ base: "lite_mobilenet_v2" })) as Detector;
      })();
      modelPromise.catch(() => (modelPromise = null));
    }
    return modelPromise;
  };

  const sizeOf = (src: Source) =>
    src instanceof HTMLVideoElement ? [src.videoWidth, src.videoHeight] : [src.naturalWidth, src.naturalHeight];

  let canvasKey = "";
  function draw(src: Source, preds: Prediction[], mirror = false) {
    const [sw, sh] = sizeOf(src);
    if (!sw || !sh) return;
    const boxW = stage!.clientWidth - 28;
    const maxH = Math.max(220, Math.min(440, window.innerHeight * 0.55));
    const scale = Math.min(boxW / sw, maxH / sh, 1.6);
    const cw = Math.max(1, Math.round(sw * scale));
    const ch = Math.max(1, Math.round(sh * scale));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const key = `${cw}x${ch}@${dpr}`;
    if (key !== canvasKey) {
      canvasKey = key;
      canvas!.width = cw * dpr;
      canvas!.height = ch * dpr;
      canvas!.style.width = `${cw}px`;
      canvas!.style.height = `${ch}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (mirror) {
      ctx.save();
      ctx.translate(cw, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(src, 0, 0, cw, ch);
      ctx.restore();
    } else {
      ctx.drawImage(src, 0, 0, cw, ch);
    }

    const cs = getComputedStyle(document.documentElement);
    const signal = cs.getPropertyValue("--signal").trim();
    const onSignal = cs.getPropertyValue("--on-signal").trim();
    ctx.font = `600 12px ${cs.getPropertyValue("--font-mono").trim()}`;
    for (const p of preds) {
      let [x, y, bw, bh] = p.bbox.map((v) => v * scale);
      if (mirror) x = cw - x - bw;
      ctx.strokeStyle = signal;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, bw, bh);
      const label = `${p.class} ${Math.round(p.score * 100)}%`;
      const tw = ctx.measureText(label).width + 10;
      const ly = y > 20 ? y - 20 : y;
      ctx.fillStyle = signal;
      ctx.fillRect(x - 1, ly, tw, 20);
      ctx.fillStyle = onSignal;
      ctx.fillText(label, x + 4, ly + 14);
    }
  }

  function showResults(preds: Prediction[] | null, ms: number | null) {
    timeEl.textContent = ms == null ? "–" : `${Math.round(ms)} ms`;
    countEl.textContent = preds ? String(preds.length) : "–";
    listEl.replaceChildren(
      ...(preds || []).slice(0, 6).map((p) => {
        const li = document.createElement("li");
        const pct = Math.round(p.score * 100);
        li.innerHTML = `<span class="lbl"></span><span class="bar"><i style="width:${(p.score * 100).toFixed(1)}%"></i></span><span class="pct">${pct}%</span>`;
        li.querySelector(".lbl")!.textContent = p.class;
        return li;
      }),
    );
  }

  async function analyse(img: HTMLImageElement, label: string) {
    if (busy) return;
    if (camOn) stopCam(false);
    busy = true;
    still = { img, preds: [], caption: label };
    caption.textContent = label;
    draw(img, []);
    showResults(null, null);
    try {
      const model = await getModel();
      setStatus("detecting");
      if (!warmed) {
        await model.detect(img, 20, 0.4); // first run compiles the GPU shaders
        warmed = true;
      }
      const t0 = performance.now();
      const preds = await model.detect(img, 20, 0.4);
      const ms = performance.now() - t0;
      still.preds = preds;
      draw(img, preds);
      showResults(preds, ms);
      setStatus(preds.length ? "done" : "none");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      busy = false;
    }
  }

  function analyseFile(file: File | undefined | null) {
    if (!file || !file.type.startsWith("image/")) {
      setStatus("badfile");
      return;
    }
    const img = new Image();
    img.onload = () => analyse(img, S.yourImage);
    img.onerror = () => setStatus("badfile");
    img.src = URL.createObjectURL(file);
  }

  async function startCam() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("camUnsupported");
      return;
    }
    camButton.disabled = true;
    try {
      camStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
    } catch {
      camButton.disabled = false;
      setStatus("camDenied");
      return;
    }
    video.srcObject = camStream;
    await video.play();
    camOn = true;
    camButton.disabled = false;
    camButton.textContent = S.camStop;
    caption.textContent = S.webcam;
    try {
      const model = await getModel();
      if (!camOn) return;
      setStatus("camLive");
      while (camOn) {
        if (video.readyState >= 2) {
          const t0 = performance.now();
          const preds = await model.detect(video, 20, 0.5);
          const ms = performance.now() - t0;
          if (!camOn) break;
          draw(video, preds, true);
          showResults(preds, ms);
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
    } catch (err) {
      console.error(err);
      stopCam(false);
      setStatus("error");
    }
  }

  function stopCam(restore = true) {
    camOn = false;
    camStream?.getTracks().forEach((track) => track.stop());
    camStream = null;
    video.srcObject = null;
    camButton.textContent = S.camStart;
    if (restore && still) {
      caption.textContent = still.caption;
      draw(still.img, still.preds);
      showResults(still.preds.length ? still.preds : null, null);
      setStatus(still.preds.length ? "done" : "idle");
    }
  }

  const sampleReady = new Promise<void>((resolve) => {
    if (sample.complete && sample.naturalWidth) resolve();
    else sample.addEventListener("load", () => resolve(), { once: true });
  });
  sampleReady.then(() => {
    if (!still) {
      still = { img: sample, preds: [], caption: S.sampleCaption };
      draw(sample, []);
    }
  });

  document.getElementById("run-sample")?.addEventListener("click", () => sampleReady.then(() => analyse(sample, S.sampleCaption)));
  fileInput.addEventListener("change", () => {
    analyseFile(fileInput.files?.[0]);
    fileInput.value = "";
  });
  camButton.addEventListener("click", () => (camOn ? stopCam() : startCam()));
  stage.addEventListener("dragover", (e) => {
    e.preventDefault();
    stage.classList.add("dragging");
  });
  stage.addEventListener("dragleave", () => stage.classList.remove("dragging"));
  stage.addEventListener("drop", (e) => {
    e.preventDefault();
    stage.classList.remove("dragging");
    analyseFile(e.dataTransfer?.files[0]);
  });
  document.addEventListener("paste", (e) => {
    const file = [...(e.clipboardData?.files || [])].find((f) => f.type.startsWith("image/"));
    if (file) analyseFile(file);
  });
  // Stop the camera when the tab is hidden: nothing keeps recording in the background.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && camOn) stopCam();
  });
  const redrawStill = () => {
    if (!camOn && still) draw(still.img, still.preds);
  };
  new ResizeObserver(redrawStill).observe(stage);
  document.addEventListener(THEME_EVENT, redrawStill);

  // Load the model and analyse the sample photo the first time the demo comes into view.
  const firstView = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      firstView.disconnect();
      sampleReady.then(() => {
        if (!camOn && still?.img === sample && !still.preds.length) analyse(sample, S.sampleCaption);
      });
    },
    { threshold: 0.3 },
  );
  firstView.observe(stage);
}
