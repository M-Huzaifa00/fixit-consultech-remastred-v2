import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/services/bookkeeping-reporting",
  "/services/cfo-advisory",
  "/services/tax-preparation-filing",
  "/services/systems-cloud-setup",
];
const SERVICE_ROUTES = ROUTES.slice(1);

/* Scroll through the page so every reveal has fired, then back to the top. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

for (const path of ROUTES) {
  test.describe(path, () => {
    test("one h1, no horizontal scroll, no axe violations (WCAG 2.2 AA)", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" }); // let axe see final colours, not mid-animation
      await page.goto(path);
      await settle(page);
      await expect(page.locator("h1")).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(" | ")}`);
      expect(summary, summary.join("\n")).toEqual([]);
    });

    test("skip link is the first stop and moves focus to main", async ({ page, isMobile }) => {
      test.skip(!!isMobile, "keyboard checks run on desktop");
      await page.goto(path);
      await page.keyboard.press("Tab");
      const skip = page.getByRole("link", { name: "Skip to content" });
      await expect(skip).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#main$/);
    });
  });
}

test("no horizontal scroll at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ROUTES) {
    await page.goto(path);
    await settle(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

for (const path of SERVICE_ROUTES) {
  test.describe(`${path} interactions`, () => {
    test("FAQ: first open, one at a time, keyboard toggles", async ({ page }) => {
      await page.goto(path);
      const btns = page.locator(".sv-fq-b");
      await expect(btns.nth(0)).toHaveAttribute("aria-expanded", "true");
      await btns.nth(1).focus();
      await page.keyboard.press("Enter");
      await expect(btns.nth(1)).toHaveAttribute("aria-expanded", "true");
      await expect(btns.nth(0)).toHaveAttribute("aria-expanded", "false");
      await page.keyboard.press("Space");
      await expect(btns.nth(1)).toHaveAttribute("aria-expanded", "false");
    });

    test("consultation modal: focus moves in, Escape closes, focus returns", async ({ page }) => {
      await page.goto(path);
      const opener = page.locator(".sv-hero .sv-btn-p");
      await opener.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog")).toBeVisible();
      await expect(page.locator("#sv-f-name")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(opener).toBeFocused();
    });

    test("pause motion toggles and pauses animations", async ({ page }) => {
      await page.goto(path);
      const pause = page.locator(".sv-pause");
      await pause.click();
      await expect(pause).toHaveAttribute("aria-pressed", "true");
      await expect(pause).toHaveText("Play motion");
      const state = await page.locator(".sv-float").evaluate((el) => getComputedStyle(el).animationPlayState);
      expect(state).toBe("paused");
    });
  });
}

test("services mega menu: keyboard open, Escape closes", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "desktop nav only");
  await page.goto("/services/cfo-advisory");
  const btn = page.getByRole("button", { name: "Services" });
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#fx-mega-svc a[aria-current=page] .fx-mt-t")).toHaveText("CFO & Advisory");
  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
});

test("service pages share the homepage's industries mega menu and preselect the industry", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "desktop nav only");
  await page.goto("/services/tax-preparation-filing");
  await page.getByRole("button", { name: "Industries" }).hover();
  await expect(page.locator("#fx-mega-ind .fx-mt")).toHaveCount(6);
  await page.locator("#fx-mega-ind .fx-mt", { hasText: "Healthcare" }).click();
  await expect(page).toHaveURL(/\/#industries$/);
  await expect(page.getByRole("tab", { selected: true })).toHaveText(/Healthcare/);
});

test("footer wordmark light band moves left to right and pauses offscreen", async ({ page }) => {
  await page.goto("/");
  const mark = page.locator(".fx-bigmark");
  await expect(mark).toHaveAttribute("aria-hidden", "true");
  const bpx = () => mark.evaluate((el) => parseFloat(getComputedStyle(el).backgroundPosition));
  expect(await mark.evaluate((el) => el.getAnimations()[0]?.playState)).toBe("paused");
  await mark.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const a = await bpx();
  await page.waitForTimeout(600);
  const b = await bpx();
  // background-position % falls from 105 to -5 while the band travels left to right.
  expect(b).toBeLessThan(a);
});

test("mobile drawer opens, traps Escape and links to every service", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/services/tax-preparation-filing");
  await page.getByRole("button", { name: "Open menu" }).click();
  const drawer = page.getByRole("dialog", { name: "Menu" });
  await expect(drawer).toBeVisible();
  await expect(drawer.locator("a.sv-dl")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
});

test("reduced motion: decorative loops are off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services/systems-cloud-setup");
  const name = await page.locator(".sv-flow").first().evaluate((el) => getComputedStyle(el).animationName);
  expect(name).toBe("none");
});

test("CFO scenario pills switch the runway", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services/cfo-advisory");
  await page.getByRole("button", { name: "Raise in Q2" }).click();
  await expect(page.locator(".sv-big")).toHaveText("31.4 mo");
});

test("/api/consultation validates input", async ({ request }) => {
  const bad = await request.post("/api/consultation", { data: { name: "A" } });
  expect(bad.status()).toBe(422);
  const ok = await request.post("/api/consultation", {
    data: { name: "Test", company: "Test Co", size: "1–10 people", turnover: "$100K–$500K", email: "test@example.com", source: "playwright" },
  });
  expect(ok.status()).toBe(200);
});
