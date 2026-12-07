"use client";

/**
 * IndustryRide — "One Road" cinematic scroll section for softclinch.com (Next.js App Router).
 * No extra packages.
 *
 * As visitors scroll, the section stays pinned and plays 12 frames like a film:
 * each frame pushes in, frames dissolve into each other, the crash frame shakes and flashes,
 * smoke fills the screen and the bike parts pop out of it as SoftClinch product boxes,
 * float while the parts rise, then fly back into the bike as it rebuilds,
 * fast scrolling adds speed lines, captions change per frame, and a road map on the right
 * shows the bike reaching Healthcare, Finance, Manufacturing and Real Estate.
 *
 * Frames:  public/industry-ride/wide/frame-01.webp … frame-14.webp   (16:9, desktop and tablets)
 *          public/industry-ride/tall/frame-01.webp … frame-14.webp   (9:16, phones; until a tall
 *          frame exists, phones show the wide one cropped to the middle)
 * Parts:   add image: "/industry-ride/parts/part-engine.png" etc. to RIDE_PRODUCTS when ready
 * Use:     <IndustryRide />  where the Industries We Serve section is (or just above it)
 * Options: <IndustryRide ext="jpg" vhPerFrame={50} ctaHref="/contact/" />
 * Edit captions in RIDE_STAGES and the product boxes in RIDE_PRODUCTS below.
 */

import { useEffect, useRef } from "react";

// #region data
export type RideStage = {
  caption: string;
  sub?: string;
  /** warn = red edges, crash = shake and flash, products = smoke and product boxes, boost = speed lines */
  fx?: "warn" | "crash" | "products" | "boost";
  /** Name shown on the road map for industry stops */
  stop?: string;
  /** How much scroll the move to the next frame takes (1 = normal, 2 = twice as long) */
  span?: number;
  /** products stage: how many frames the boxes float before flying into the bike (default 1) */
  holdFrames?: number;
  /** products stage: where the rebuilt bike sits in the frame the boxes fly into, as [x, y] from 0 to 1 */
  target?: [number, number];
  /** Frame file number to show (default: the stage's own position, 1, 2, 3 …) */
  frame?: number;
};

export type RideProduct = {
  /** Bike part the product stands for */
  part: string;
  /** Product name shown on the box */
  label: string;
  icon: "engine" | "headlight" | "wheel" | "indicators" | "mirror" | "handlebar" | "horn";
  /** Optional part image (PNG with transparent background) shown instead of the icon */
  image?: string;
};

export const RIDE_PRODUCTS: RideProduct[] = [
  { part: "Engine", label: "SAP Consulting & ERP", icon: "engine" },
  { part: "Headlight", label: "Website Development", icon: "headlight" },
  { part: "Wheel", label: "E-commerce", icon: "wheel" },
  { part: "Indicators", label: "Digital Marketing", icon: "indicators" },
  { part: "Mirror", label: "SAP AMS Support", icon: "mirror" },
  { part: "Handlebar", label: "Custom Applications", icon: "handlebar" },
  { part: "Horn", label: "WhatsApp Automation", icon: "horn" },
];

export const RIDE_ICONS: Record<RideProduct["icon"], string> = {
  engine: '<rect x="5" y="7" width="14" height="10" rx="2"/><path d="M8 7V4h8v3M3 10h2M3 14h2M19 10h2M19 14h2M9 17v3M15 17v3"/>',
  headlight: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7"/>',
  indicators: '<path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/>',
  mirror: '<ellipse cx="14" cy="8" rx="6" ry="4.5"/><path d="M11 12l-6 9"/>',
  handlebar: '<path d="M2 9h4l3 4h6l3-4h4M2 9v3M22 9v3M12 13v7"/>',
  horn: '<path d="M3 10v4h4l8 5V5l-8 5H3Z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
};

export const RIDE_STAGES: RideStage[] = [
  { caption: "Your business is moving fast." },
  { caption: "But every task runs on a different road.", sub: "Billing, stock, leads and WhatsApp, each on its own." },
  { caption: "Orders missed. Data lost. Customers waiting.", fx: "warn" },
  { caption: "Without one system, growth crashes.", fx: "crash", span: 1.4 },
  { caption: "That's where SoftClinch comes in.", sub: "Out of the smoke, every part is one of our products.", fx: "products", span: 1.6, holdFrames: 1, target: [0.5, 0.56] },
  { caption: "Every part of your business, built by one team.", span: 1.6 },
  { caption: "Rebuilt to work as one.", span: 1.2 },
  { caption: "Ready to ride." },
  { caption: "One road. Full speed.", fx: "boost" },
  { caption: "Healthcare", sub: "Secure communication systems, automation workflows and scalable healthcare technology.", stop: "Healthcare" },
  { caption: "Finance & Banking", sub: "Enterprise-grade automation, API integrations and secure digital systems.", stop: "Finance" },
  { caption: "Manufacturing", sub: "SAP-integrated automation, workflow optimisation and operational efficiency.", stop: "Manufacturing" },
  { caption: "Real Estate", sub: "Lead automation, customer engagement and WhatsApp communication.", stop: "Real Estate" },
  { caption: "One road for every industry.", sub: "Tell us where your business is stuck. We'll map the road." },
];

/** Uses only frames 1 to 9 (available now). Switch to RIDE_STAGES once frames 10 to 14 are in place. */
export const RIDE_STAGES_NINE: RideStage[] = [
  ...RIDE_STAGES.slice(0, 9),
  { caption: "One road for every industry.", sub: "Healthcare, finance, manufacturing, real estate and more. Tell us where your business is stuck.", frame: 9 },
];
// #endregion data

// #region css
export const RIDE_CSS = `
.sc-ride{position:relative;background:#020b16;color:#fff}
.sc-ride *{box-sizing:border-box}
.sc-ride__stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.sc-ride__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sc-ride__top{position:absolute;top:clamp(92px,13vh,140px);left:max(5vw,20px);display:flex;align-items:center;gap:14px;z-index:2}
.sc-ride__eyebrow{margin:0;font:700 14px/1 Arial,Helvetica,sans-serif;padding:9px 15px;border-radius:99px;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff}
.sc-ride__hint{font:14px/1 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.8);transition:opacity .4s}
.sc-ride__hint[data-hidden]{opacity:0}
.sc-ride__captions{position:absolute;left:max(5vw,20px);right:calc(max(4vw,18px) + 170px);bottom:clamp(44px,11vh,120px);z-index:2;height:0}
.sc-ride__caption{position:absolute;left:0;bottom:0;max-width:760px;opacity:0;visibility:hidden;transform:translateY(22px);transition:opacity .5s ease,transform .7s cubic-bezier(.2,.7,.2,1),visibility 0s .5s}
.sc-ride__caption[data-active="true"]{opacity:1;visibility:visible;transform:none;transition:opacity .5s ease,transform .7s cubic-bezier(.2,.7,.2,1),visibility 0s}
.sc-ride__caption h3{margin:0;font-family:"Space Grotesk",Arial,Helvetica,sans-serif;font-weight:700;font-size:clamp(32px,5.2vw,68px);line-height:1.04;letter-spacing:-.01em;text-wrap:balance;color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.55)}
.sc-ride__caption p{margin:14px 0 0;font:clamp(16px,1.5vw,20px)/1.5 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.9);max-width:44ch;text-shadow:0 1px 14px rgba(0,0,0,.6)}
.sc-ride__cta{display:inline-flex;align-items:center;justify-content:center;margin-top:24px;min-height:52px;padding:0 30px;border-radius:99px;background:#009966;color:#fff;font:700 17px Arial,Helvetica,sans-serif;text-decoration:none;box-shadow:0 10px 30px -10px rgba(0,153,102,.8)}
.sc-ride__cta:hover{background:#00845a}
.sc-ride__cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
.sc-ride__map{position:absolute;right:max(4vw,18px);top:24vh;bottom:24vh;width:170px;z-index:2}
.sc-ride__track{position:absolute;right:10px;top:0;bottom:0;width:4px;border-radius:4px;background:rgba(255,255,255,.2)}
.sc-ride__fill{position:absolute;inset:0;border-radius:4px;background:linear-gradient(#5aa9ff 0%,#ff4d3d 22%,#f5a524 34%,#00cc88 50%,#00cc88 100%);clip-path:inset(0 0 100% 0)}
.sc-ride__stop{position:absolute;right:5px;display:flex;align-items:center;gap:10px;flex-direction:row-reverse;transform:translateY(-50%)}
.sc-ride__stop i{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.65);background:#020b16;transition:background .3s,border-color .3s,box-shadow .3s}
.sc-ride__stop span{font:700 13px/1 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.7);white-space:nowrap;transition:color .3s;text-shadow:0 1px 8px rgba(0,0,0,.6)}
.sc-ride__stop[data-passed] i{background:#009966;border-color:#8affd6;box-shadow:0 0 14px #00cc88}
.sc-ride__stop[data-passed] span{color:#fff}
.sc-ride__bike{position:absolute;right:-6px;top:0;width:36px;height:36px;margin-top:-18px;border-radius:50%;background:#fff;color:#003366;display:grid;place-items:center;box-shadow:0 6px 18px rgba(0,0,0,.45)}
.sc-ride__bike svg{width:22px;height:22px}
.sc-ride__loading{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:14px/1 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.75);transition:opacity .4s;z-index:1}
.sc-ride__loading[data-hidden]{opacity:0}
.sc-ride__products{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:min(900px,90vw);display:flex;flex-wrap:wrap;justify-content:center;gap:14px;z-index:2;pointer-events:none}
.sc-ride__product{flex:0 0 calc(25% - 11px);display:flex;align-items:center;gap:12px;padding:13px 15px;border-radius:18px;background:rgba(255,255,255,.94);color:#003366;box-shadow:0 22px 44px -18px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.7) inset;opacity:0;visibility:hidden;will-change:transform,opacity}
.sc-ride__product small{display:block;font:700 12px/1.2 Arial,Helvetica,sans-serif;color:#009966;margin-bottom:3px}
.sc-ride__product b{display:block;font:700 15px/1.2 "Space Grotesk",Arial,Helvetica,sans-serif}
.sc-ride__picon{flex:none;width:44px;height:44px;border-radius:12px;background:#e3f6ef;color:#009966;display:grid;place-items:center;overflow:hidden}
.sc-ride__picon svg{width:24px;height:24px}
.sc-ride__picon img{width:100%;height:100%;object-fit:contain}
@media (max-width:980px) and (min-width:701px){.sc-ride__product{flex-basis:calc(33.33% - 10px)}}
@media (max-width:700px){
  .sc-ride__products{gap:8px;width:calc(100vw - 76px);top:40%;left:calc(50% - 20px)}
  .sc-ride__product{flex-basis:calc(50% - 4px);padding:9px 10px;gap:8px;border-radius:14px}
  .sc-ride__product small{font-size:11px;margin-bottom:2px}
  .sc-ride__product b{font-size:13px}
  .sc-ride__picon{width:32px;height:32px;border-radius:10px}
  .sc-ride__picon svg{width:18px;height:18px}
  .sc-ride__map{top:30vh;bottom:42vh;width:30px;right:12px}
  .sc-ride__stop span{display:none}
  .sc-ride__captions{right:56px;bottom:clamp(36px,8vh,80px)}
  .sc-ride__top{top:88px}
}
@media (prefers-reduced-motion:reduce){.sc-ride__caption{transition:none}}
`;
// #endregion css

// #region engine
export type RideOptions = {
  stages: RideStage[];
  /** 16:9 frame URLs, one per stage */
  wide: string[];
  /** 9:16 frame URLs for phones (optional; wide frames are cropped if missing) */
  tall?: string[];
};

type Frame = { img: HTMLImageElement; ok: boolean; started: boolean };

export function startRide(root: HTMLElement, opts: RideOptions): () => void {
  const canvas = root.querySelector<HTMLCanvasElement>("[data-ride-canvas]");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return () => {};

  const stages = opts.stages;
  const N = stages.length;
  const captions = Array.from(root.querySelectorAll<HTMLElement>("[data-ride-caption]"));
  const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-ride-stop]"));
  const bar = root.querySelector<HTMLElement>("[data-ride-bar]");
  const bike = root.querySelector<HTMLElement>("[data-ride-bike]");
  const hint = root.querySelector<HTMLElement>("[data-ride-hint]");
  const loading = root.querySelector<HTMLElement>("[data-ride-loading]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const crashAt = stages.findIndex((s) => s.fx === "crash");
  const prodAt = stages.findIndex((s) => s.fx === "products");
  const target = (prodAt >= 0 && stages[prodAt].target) || [0.5, 0.56];
  const hold = prodAt >= 0 ? stages[prodAt].holdFrames ?? 1 : 1;
  const stageEl = canvas.parentElement as HTMLElement;
  const prodEls = Array.from(root.querySelectorAll<HTMLElement>("[data-ride-product]"));
  const prodBase = prodEls.map(() => ({ x: 0, y: 0 }));
  const spans = stages.slice(0, N - 1).map((s) => Math.max(0.2, s.span ?? 1));
  const total = rideScrollUnits(stages);
  const warnAt = stages.findIndex((s) => s.fx === "warn");
  const boostAt = stages.findIndex((s) => s.fx === "boost");

  const sets: Record<"wide" | "tall", Frame[]> = { wide: [], tall: [] };
  let set: "wide" | "tall" = "wide";
  let w = 0;
  let h = 0;
  let pos = 0; // smoothed frame position, 0 … N-1
  let vel = 0; // frames per second
  let active = -1;
  let raf = 0;
  let last = performance.now();
  let t = 0;
  let visible = false;
  let alive = true;
  let loadingStarted = false;
  let impactAt = -10; // time the crash was last passed: drives a one-off flash and shake

  const vignette = document.createElement("canvas");
  const smokeCv = document.createElement("canvas");
  const puffs = Array.from({ length: 24 }, () => ({
    x: 0.1 + Math.random() * 0.8,
    y: 0.2 + Math.random() * 0.65,
    r: 0.16 + Math.random() * 0.22,
    dx: (Math.random() - 0.5) * 0.09,
    dy: -0.03 - Math.random() * 0.07,
    ph: Math.random() * Math.PI * 2,
  }));
  const lines = Array.from({ length: 70 }, () => ({
    a: Math.random() * Math.PI * 2,
    r: 0.32 + Math.random() * 0.3,
    len: 0.4 + Math.random() * 0.8,
    phase: Math.random(),
    o: 0.4 + Math.random() * 0.6,
  }));

  function makeSet(urls: string[] | undefined): Frame[] {
    return (urls ?? []).map(() => ({ img: new Image(), ok: false, started: false }));
  }
  sets.wide = makeSet(opts.wide);
  sets.tall = makeSet(opts.tall);

  function load(which: "wide" | "tall", i: number) {
    const urls = which === "wide" ? opts.wide : opts.tall;
    const f = sets[which][i];
    if (!f || f.started || !urls) return;
    f.started = true;
    f.img.decoding = "async";
    f.img.onload = () => {
      f.ok = true;
      updateLoading();
    };
    f.img.onerror = () => {
      if (which === "tall") load("wide", i); // no tall frame yet: crop the wide one
      updateLoading();
    };
    f.img.src = urls[i];
  }

  function loadSet(which: "wide" | "tall") {
    // nearest frames first
    const start = Math.round(pos);
    const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => Math.abs(a - start) - Math.abs(b - start));
    for (const i of order) load(which, i);
  }

  function updateLoading() {
    if (!loading) return;
    const frames = sets[set];
    const done = frames.filter((f, i) => f.ok || sets.wide[i]?.ok).length;
    if (frameAt(Math.round(pos)) || done === frames.length) loading.dataset.hidden = "";
    else loading.textContent = `Loading the ride… ${Math.round((done / Math.max(1, frames.length)) * 100)}%`;
  }

  function chooseSet() {
    const wantTall = w / h < 0.8 && sets.tall.length === N;
    const next = wantTall ? "tall" : "wide";
    if (next !== set) {
      set = next;
      if (loadingStarted) loadSet(set);
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas!.clientWidth || window.innerWidth;
    h = canvas!.clientHeight || window.innerHeight;
    canvas!.width = Math.round(w * dpr);
    canvas!.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    smokeCv.width = Math.max(1, Math.round(w / 3));
    smokeCv.height = Math.max(1, Math.round(h / 3));
    vignette.width = Math.max(1, Math.round(w / 2));
    vignette.height = Math.max(1, Math.round(h / 2));
    const v = vignette.getContext("2d");
    if (v) {
      const g = v.createRadialGradient(vignette.width / 2, vignette.height * 0.45, Math.min(vignette.width, vignette.height) * 0.25, vignette.width / 2, vignette.height / 2, Math.hypot(vignette.width, vignette.height) * 0.6);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.62)");
      v.fillStyle = g;
      v.fillRect(0, 0, vignette.width, vignette.height);
      // darker band at the bottom so captions stay readable
      const b = v.createLinearGradient(0, vignette.height * 0.5, 0, vignette.height);
      b.addColorStop(0, "rgba(2,11,22,0)");
      b.addColorStop(1, "rgba(2,11,22,0.7)");
      v.fillStyle = b;
      v.fillRect(0, 0, vignette.width, vignette.height);
    }
    chooseSet();
    measureProducts();
    draw();
    updateProducts();
  }

  function targetPos() {
    const r = root.getBoundingClientRect();
    const run = Math.max(1, r.height - window.innerHeight);
    const p = clamp(-r.top / run, 0, 1);
    // short hold on the first and last frame, longer scroll for frames with a span
    let s = p * total - HOLD_START;
    let frame = N - 1;
    if (s <= 0) frame = 0;
    else {
      for (let k = 0; k < spans.length; k++) {
        if (s <= spans[k]) {
          frame = k + s / spans[k];
          break;
        }
        s -= spans[k];
      }
    }
    return { p, frame };
  }

  function measureProducts() {
    const sr = stageEl.getBoundingClientRect();
    prodEls.forEach((el, j) => {
      const keep = el.style.transform;
      el.style.transform = "none";
      const r = el.getBoundingClientRect();
      prodBase[j] = { x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top };
      el.style.transform = keep;
    });
  }

  // Product boxes: pop out of the smoke one by one, float, then fly into the bike.
  function updateProducts() {
    if (prodAt < 0 || !prodEls.length) return;
    const tx = target[0] * w;
    const ty = target[1] * h;
    prodEls.forEach((el, j) => {
      const appear = clamp((pos - (prodAt - 0.3 + j * 0.09)) / 0.24, 0, 1);
      const fly = clamp((pos - (prodAt + hold + 0.45 + j * 0.06)) / 0.36, 0, 1);
      const op = appear * (1 - fly * fly);
      if (op <= 0.001) {
        if (el.style.visibility !== "hidden") {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
        }
        return;
      }
      el.style.visibility = "visible";
      el.style.opacity = op.toFixed(3);
      if (reduce) {
        el.style.transform = "none";
        return;
      }
      const e = fly * fly * fly; // accelerate into the bike
      const dx = (tx - prodBase[j].x) * e;
      const dy = (ty - prodBase[j].y) * e + Math.sin(t * 1.6 + j) * 4 * (1 - fly);
      const scale = backOut(appear) * (1 - 0.82 * e);
      const rot = (1 - appear) * (j % 2 ? 8 : -8) + e * (j % 2 ? -18 : 18);
      el.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    });
  }

  function frameAt(i: number): HTMLImageElement | null {
    const frames = sets[set];
    const f = frames[i];
    if (f?.ok) return f.img;
    if (set === "tall" && sets.wide[i]?.ok) return sets.wide[i].img;
    // fall back to the nearest loaded frame
    for (let d = 1; d < N; d++) {
      const a = frames[i - d];
      if (a?.ok) return a.img;
      const b = frames[i + d];
      if (b?.ok) return b.img;
    }
    return null;
  }

  function drawCover(img: HTMLImageElement, zoom: number, ox: number, oy: number, alpha: number) {
    const c = ctx!;
    const iw = img.naturalWidth || 1;
    const ih = img.naturalHeight || 1;
    const s = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * s;
    const dh = ih * s;
    c.globalAlpha = alpha;
    c.drawImage(img, (w - dw) / 2 + ox, (h - dh) / 2 + oy, dw, dh);
    c.globalAlpha = 1;
  }

  function bump(x: number, centre: number, width: number) {
    if (centre < 0) return 0;
    return Math.max(0, 1 - Math.abs(x - centre) / width);
  }

  function draw() {
    const c = ctx!;
    const i = clamp(Math.floor(pos), 0, N - 1);
    const f = pos - i;
    const dense = N > 30; // a cut-up video: plain crossfade
    const mixA = dense ? f : smooth(clamp((f - 0.62) / 0.38, 0, 1));

    // camera
    const hit = reduce || crashAt < 0 ? 0 : Math.max(0, 1 - (t - impactAt) / 0.75);
    const shake = hit * hit * 28;
    const ox = shake ? (Math.random() - 0.5) * shake : 0;
    const oy = shake ? (Math.random() - 0.5) * shake : 0;
    const push = (k: number, lp: number) => 1.03 + (stages[k]?.fx === "boost" ? 0.16 : 0.08) * lp;

    c.fillStyle = "#020b16";
    c.fillRect(0, 0, w, h);
    const a = frameAt(i);
    if (a) drawCover(a, push(i, f), ox, oy, 1);
    if (i + 1 < N && mixA > 0) {
      const b = frameAt(i + 1);
      if (b && b !== a) drawCover(b, push(i + 1, 0) + 0.02 * (1 - mixA), ox, oy, mixA);
    }
    if (!a) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#06213d");
      g.addColorStop(1, "#020b16");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }

    // red warning edges
    const warn = Math.max(bump(pos, warnAt, 1.1), bump(pos, crashAt, 0.8)) * 0.55;
    if (warn > 0.01) {
      const g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.6);
      g.addColorStop(0, "rgba(255,40,20,0)");
      g.addColorStop(1, `rgba(255,40,20,${warn.toFixed(3)})`);
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }

    // speed lines: always on the boost frame, and whenever the visitor scrolls fast
    if (!reduce) {
      const speed = Math.max(bump(pos, boostAt, 0.9) * 0.75, clamp(Math.abs(vel) / 3.2, 0, 1));
      if (speed > 0.04) {
        const cx = w / 2;
        const cy = h * 0.47;
        const m = Math.hypot(w, h) / 2;
        c.lineCap = "round";
        for (const L of lines) {
          const run = (L.phase + t * (0.6 + 1.6 * speed)) % 1;
          const r1 = (L.r + run * 0.5) * m;
          const r2 = r1 + L.len * (0.08 + 0.3 * speed) * m;
          c.strokeStyle = `rgba(255,255,255,${(L.o * speed * 0.35 * (1 - run)).toFixed(3)})`;
          c.lineWidth = 1 + speed * 1.5;
          c.beginPath();
          c.moveTo(cx + Math.cos(L.a) * r1, cy + Math.sin(L.a) * r1);
          c.lineTo(cx + Math.cos(L.a) * r2, cy + Math.sin(L.a) * r2);
          c.stroke();
        }
      }
    }

    // smoke after the crash
    const smoke = prodAt < 0 ? 0 : 0.5 * smooth(clamp((pos - (crashAt + 0.1)) / 0.6, 0, 1)) * (1 - smooth(clamp((pos - (prodAt + 0.55)) / 0.6, 0, 1)));
    if (smoke > 0.01) {
      const sc = smokeCv.getContext("2d");
      if (sc) {
        const sw = smokeCv.width;
        const sh = smokeCv.height;
        const age = pos - crashAt;
        const cool = clamp(age - 0.3, 0, 1);
        const col = [Math.round(232 - 26 * cool), Math.round(196 + 16 * cool), Math.round(168 + 54 * cool)];
        sc.clearRect(0, 0, sw, sh);
        for (const pf of puffs) {
          const px = (pf.x + pf.dx * age + 0.015 * Math.sin(t * 0.4 + pf.ph)) * sw;
          const py = (pf.y + pf.dy * age + 0.012 * Math.cos(t * 0.33 + pf.ph)) * sh;
          const pr = pf.r * (0.75 + 0.35 * age) * Math.max(sw, sh);
          const g = sc.createRadialGradient(px, py, 0, px, py, pr);
          g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${(0.5 * smoke).toFixed(3)})`);
          g.addColorStop(0.6, `rgba(${col[0]},${col[1]},${col[2]},${(0.18 * smoke).toFixed(3)})`);
          g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
          sc.fillStyle = g;
          sc.fillRect(px - pr, py - pr, pr * 2, pr * 2);
        }
        c.drawImage(smokeCv, 0, 0, w, h);
        c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${(0.14 * smoke).toFixed(3)})`;
        c.fillRect(0, 0, w, h);
      }
    }

    // green burst where the boxes land in the bike
    const land = prodAt < 0 || reduce ? 0 : bump(pos, prodAt + hold + 0.92, 0.32);
    if (land > 0.01) {
      const lx = target[0] * w;
      const ly = target[1] * h;
      const R = Math.min(w, h) * (0.18 + 0.2 * land);
      const g = c.createRadialGradient(lx, ly, 0, lx, ly, R);
      g.addColorStop(0, `rgba(160,255,215,${(0.75 * land).toFixed(3)})`);
      g.addColorStop(0.35, `rgba(0,204,136,${(0.45 * land).toFixed(3)})`);
      g.addColorStop(1, "rgba(0,153,102,0)");
      c.fillStyle = g;
      c.fillRect(lx - R, ly - R, R * 2, R * 2);
    }

    c.drawImage(vignette, 0, 0, w, h);

    // impact flash
    const flash = Math.pow(Math.max(0, 1 - (t - impactAt) / 0.45), 2) * (reduce ? 0 : 0.8);
    if (flash > 0.01) {
      c.fillStyle = `rgba(255,244,230,${flash.toFixed(3)})`;
      c.fillRect(0, 0, w, h);
    }
  }

  function updateUi(p: number) {
    const k = clamp(Math.floor(pos + 0.38), 0, N - 1);
    if (k !== active) {
      captions.forEach((el, idx) => {
        if (idx === k) el.dataset.active = "true";
        else delete el.dataset.active;
      });
      active = k;
    }
    if (bar) bar.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`;
    if (bike) bike.style.top = `${(p * 100).toFixed(2)}%`;
    for (const s of stops) {
      const at = Number(s.dataset.rideStop);
      if (pos >= at - 0.4) s.dataset.passed = "";
      else delete s.dataset.passed;
    }
    if (hint) {
      if (p > 0.015) hint.dataset.hidden = "";
      else delete hint.dataset.hidden;
    }
  }

  function loop(now: number) {
    if (!alive || !visible) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    t += dt;
    const { p, frame } = targetPos();
    const prev = pos;
    pos += (frame - pos) * (reduce ? 1 : 1 - Math.exp(-dt * 7));
    if (Math.abs(frame - pos) < 0.001) pos = frame;
    const inst = (pos - prev) / dt;
    if (crashAt >= 0 && prev < crashAt - 0.12 && pos >= crashAt - 0.12) impactAt = t;
    vel += (inst - vel) * Math.min(1, dt * 8);
    draw();
    updateUi(p);
    updateProducts();
    raf = requestAnimationFrame(loop);
  }

  const near = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting) && !loadingStarted) {
        loadingStarted = true;
        loadSet(set);
        updateLoading();
      }
    },
    { rootMargin: "150% 0px" }
  );
  const onScreen = new IntersectionObserver((entries) => {
    const was = visible;
    visible = entries.some((e) => e.isIntersecting);
    if (visible && !was) {
      last = performance.now();
      pos = targetPos().frame;
      raf = requestAnimationFrame(loop);
    } else if (!visible) {
      cancelAnimationFrame(raf);
    }
  });

  const onResize = () => resize();
  window.addEventListener("resize", onResize);
  resize();
  document.fonts?.ready.then(() => alive && measureProducts());
  updateUi(targetPos().p);
  near.observe(root);
  onScreen.observe(root);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    near.disconnect();
    onScreen.disconnect();
    window.removeEventListener("resize", onResize);
  };
}

const HOLD_START = 0.35;
const HOLD_END = 0.8;

/** Total scroll units of the ride: a short hold at each end plus each frame's span. */
export function rideScrollUnits(stages: RideStage[]) {
  return HOLD_START + HOLD_END + stages.slice(0, -1).reduce((a, s) => a + Math.max(0.2, s.span ?? 1), 0);
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}

function backOut(x: number) {
  const k = 1.9;
  const u = x - 1;
  return 1 + (k + 1) * u * u * u + k * u * u;
}

function smooth(x: number) {
  return x * x * (3 - 2 * x);
}
// #endregion engine

type IndustryRideProps = {
  /** Folder in /public that holds wide/ and tall/ */
  basePath?: string;
  /** File extension of the frames */
  ext?: string;
  stages?: RideStage[];
  products?: RideProduct[];
  /** Scroll distance per frame, in % of screen height. Lower = faster ride. */
  vhPerFrame?: number;
  ctaHref?: string;
  ctaLabel?: string;
  /** Set false if you only have 16:9 frames */
  hasTallFrames?: boolean;
  /** Small label at the top of the section */
  eyebrow?: string;
};

export default function IndustryRide({
  basePath = "/industry-ride",
  ext = "webp",
  stages = RIDE_STAGES,
  products = RIDE_PRODUCTS,
  vhPerFrame = 60,
  ctaHref = "/contact/",
  ctaLabel = "Talk to us",
  hasTallFrames = true,
  eyebrow = "Industries We Serve",
}: IndustryRideProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const names = stages.map((s, i) => `frame-${String(s.frame ?? i + 1).padStart(2, "0")}.${ext}`);
    return startRide(el, {
      stages,
      wide: names.map((n) => `${basePath}/wide/${n}`),
      tall: hasTallFrames ? names.map((n) => `${basePath}/tall/${n}`) : undefined,
    });
  }, [basePath, ext, stages, products, hasTallFrames]);

  const last = stages.length - 1;

  return (
    <section ref={ref} className="sc-ride" style={{ height: `${Math.round(rideScrollUnits(stages) * vhPerFrame + 100)}vh` }} aria-label={eyebrow}>
      <style dangerouslySetInnerHTML={{ __html: RIDE_CSS }} />
      <div className="sc-ride__stage">
        <canvas data-ride-canvas="" className="sc-ride__canvas" aria-hidden="true" />
        <div className="sc-ride__loading" data-ride-loading="">Loading the ride…</div>

        <div className="sc-ride__top">
          <h2 className="sc-ride__eyebrow">{eyebrow}</h2>
          <span className="sc-ride__hint" data-ride-hint="">Scroll to ride</span>
        </div>

        {stages.some((s) => s.fx === "products") ? (
          <div className="sc-ride__products">
            {products.map((pr, i) => (
              <div key={i} className="sc-ride__product" data-ride-product="">
                <span className="sc-ride__picon">
                  {pr.image ? (
                    <img src={pr.image} alt="" loading="lazy" />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: RIDE_ICONS[pr.icon] }}
                    />
                  )}
                </span>
                <span>
                  <small>{pr.part}</small>
                  <b>{pr.label}</b>
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <div className="sc-ride__captions">
          {stages.map((s, i) => (
            <div key={i} className="sc-ride__caption" data-ride-caption="" data-active={i === 0 ? "true" : undefined}>
              <h3>{s.caption}</h3>
              {s.sub ? <p>{s.sub}</p> : null}
              {i === last ? (
                <a className="sc-ride__cta" href={ctaHref}>
                  {ctaLabel}
                </a>
              ) : null}
            </div>
          ))}
        </div>

        <div className="sc-ride__map" aria-hidden="true">
          <div className="sc-ride__track">
            <div className="sc-ride__fill" data-ride-bar="" />
          </div>
          {stages.map((s, i) =>
            s.stop ? (
              <div key={i} className="sc-ride__stop" data-ride-stop={i} style={{ top: `${(i / last) * 100}%` }}>
                <i />
                <span>{s.stop}</span>
              </div>
            ) : null
          )}
          <div className="sc-ride__bike" data-ride-bike="">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5.5" cy="16.5" r="3.5" />
              <circle cx="18.5" cy="16.5" r="3.5" />
              <path d="M5.5 16.5 9 10h5l2 3.5M14 10l-1-3h3M12 16.5h2.5l2-3.5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
