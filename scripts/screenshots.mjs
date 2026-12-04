// Full-page screenshots of every route at 1440 and 390 into docs/compare/.
// Usage: npm run build && npm start   (in one terminal)
//        npm run shots                (in another; BASE_URL defaults to http://localhost:3000)
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = fileURLToPath(new URL("../docs/compare/", import.meta.url));
const ROUTES = {
  home: "/",
  "bookkeeping-reporting": "/services/bookkeeping-reporting",
  "cfo-advisory": "/services/cfo-advisory",
  "tax-preparation-filing": "/services/tax-preparation-filing",
  "systems-cloud-setup": "/services/systems-cloud-setup",
  careers: "/careers",
};
const SIZES = [
  { w: 1440, h: 900, mobile: false },
  { w: 390, h: 844, mobile: true },
];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
for (const s of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, isMobile: s.mobile, hasTouch: s.mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const [name, path] of Object.entries(ROUTES)) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    // Scroll through once so every scroll reveal has played, then return to the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1500);
    const file = `${OUT}${name}-${s.w}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log("saved", file);
  }
  await ctx.close();
}
await browser.close();
