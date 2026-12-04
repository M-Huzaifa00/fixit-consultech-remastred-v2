// Motion performance probe for the production build.
// Usage: npm run build && npm start   (one terminal)
//        npm run perf                 (another; BASE_URL defaults to http://localhost:3000, PATHNAME to /)
// Applies 4x CPU throttling, then measures:
//   1. a slow scroll from top to bottom: long tasks, slow frames, Layout / Recalculate Style counts, React commits
//   2. 4 s idle with the hero in view: React commits (timers) and slow frames (looping animation cost)
//   3. 4 s idle at the bottom of the page: animations still running while the hero is offscreen
import { chromium } from "@playwright/test";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const PATH = process.env.PATHNAME || "/";
const W = Number(process.env.WIDTH || 1440);

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: 900 } });

// Count React commits through the DevTools hook React looks for at start-up (works in production builds).
await page.addInitScript(() => {
  window.__commits = 0;
  window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    supportsFiber: true,
    renderers: new Map(),
    inject() { return 1; },
    onCommitFiberRoot() { window.__commits++; },
    onCommitFiberUnmount() {},
    onPostCommitFiberRoot() {},
    checkDCE() {},
  };
  window.__long = [];
  new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push(e.duration))).observe({ type: "longtask", buffered: true });
});

const cdp = await page.context().newCDPSession(page);
await cdp.send("Performance.enable");
await page.goto(BASE + PATH, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
// Instant scrolling, so the probe controls the pace (the site sets scroll-behavior: smooth).
await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

const metrics = async () => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
const frames = (ms) =>
  page.evaluate(
    (ms) =>
      new Promise((res) => {
        const d = [];
        let last = performance.now();
        const t0 = last;
        const f = (now) => {
          d.push(now - last);
          last = now;
          if (now - t0 < ms) requestAnimationFrame(f);
          else res(d);
        };
        requestAnimationFrame(f);
      }),
    ms
  );
const reset = () => page.evaluate(() => { window.__commits = 0; window.__long = []; });
const read = () => page.evaluate(() => ({ commits: window.__commits, long: window.__long.slice() }));
const summarise = (d) => ({
  frames: d.length,
  avgFps: +(1000 / (d.reduce((a, b) => a + b, 0) / d.length)).toFixed(1),
  slowFrames: d.filter((x) => x > 33.4).length,
  worstFrameMs: +Math.max(...d).toFixed(1),
});

// 1. slow scroll
await reset();
const m0 = await metrics();
const scrollFrames = page.evaluate(
  () =>
    new Promise((res) => {
      const d = [];
      let last = performance.now();
      const max = document.documentElement.scrollHeight - innerHeight;
      const step = () => {
        const now = performance.now();
        d.push(now - last);
        last = now;
        window.scrollBy(0, 24);
        if (window.scrollY < max - 1 && d.length < 3000) requestAnimationFrame(step);
        else res(d);
      };
      requestAnimationFrame(step);
    })
);
const sd = await scrollFrames;
const m1 = await metrics();
const r1 = await read();
const scroll = {
  ...summarise(sd),
  longTasks: r1.long.length,
  longestTaskMs: r1.long.length ? +Math.max(...r1.long).toFixed(0) : 0,
  layouts: m1.LayoutCount - m0.LayoutCount,
  styleRecalcs: m1.RecalcStyleCount - m0.RecalcStyleCount,
  layoutMs: +((m1.LayoutDuration - m0.LayoutDuration) * 1000).toFixed(0),
  styleMs: +((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 1000).toFixed(0),
  scriptMs: +((m1.ScriptDuration - m0.ScriptDuration) * 1000).toFixed(0),
  reactCommits: r1.commits,
};

// 2. idle with the hero in view
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
await reset();
const m2 = await metrics();
const hd = await frames(4000);
const m3 = await metrics();
const r2 = await read();
const heroIdle = {
  ...summarise(hd),
  reactCommits: r2.commits,
  longTasks: r2.long.length,
  styleRecalcs: m3.RecalcStyleCount - m2.RecalcStyleCount,
  layouts: m3.LayoutCount - m2.LayoutCount,
  runningAnimations: await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length),
};

// 3. idle at the bottom (hero offscreen)
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await page.waitForTimeout(800);
await reset();
const bd = await frames(4000);
const r3 = await read();
const bottomIdle = {
  ...summarise(bd),
  reactCommits: r3.commits,
  runningAnimations: await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length),
  runningOffscreen: await page.evaluate(
    () =>
      document.getAnimations().filter((a) => {
        if (a.playState !== "running") return false;
        const el = a.effect && a.effect.target;
        if (!el || !el.getBoundingClientRect) return false;
        const r = el.getBoundingClientRect();
        return r.bottom < 0 || r.top > innerHeight;
      }).length
  ),
};

console.log(JSON.stringify({ path: PATH, width: W, cpuThrottle: 4, scroll, heroIdle, bottomIdle }, null, 2));
await browser.close();
