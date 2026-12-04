import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/services/bookkeeping-reporting",
  "/services/cfo-advisory",
  "/services/tax-preparation-filing",
  "/services/systems-cloud-setup",
  "/careers",
];
const SERVICE_ROUTES = ROUTES.filter((p) => p.startsWith("/services/"));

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

    test("consultation dialog: opens with this service pre-ticked, Escape closes, focus returns", async ({ page }) => {
      await page.goto(path);
      const opener = page.locator(".sv-hero .sv-btn-p");
      await opener.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("dialog", { name: "Schedule a free consultation." })).toBeVisible();
      await expect(page.locator("#cs-h0")).toBeFocused();
      const name = (await page.locator(".sv-crumb [aria-current=page]").textContent())!.trim();
      await expect(page.locator(`input[name=services][value="${name}"]`)).toBeChecked();
      await expect(page.locator("input[name=services]:checked")).toHaveCount(1);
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

/* ------------------------------------------------------------------ careers */

test("careers: no horizontal scroll at 834px", async ({ page }) => {
  await page.setViewportSize({ width: 834, height: 1112 });
  await page.goto("/careers");
  await settle(page);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("careers: segmented control picks the matching role", async ({ page }) => {
  await page.goto("/careers");
  const rows = page.locator(".cr-row");
  await expect(rows.nth(0)).toHaveClass(/is-match/);
  await expect(page.locator(".cr-match:visible")).toHaveCount(1);
  await page.getByRole("button", { name: "Still studying" }).click();
  await expect(page.getByRole("button", { name: "Still studying" })).toHaveAttribute("aria-pressed", "true");
  await expect(rows.nth(1)).toHaveClass(/is-match/);
  await expect(rows.nth(0)).not.toHaveClass(/is-match/);
  await expect(page.locator(".cr-match:visible")).toHaveCount(1);
});

test("careers: board row opens its role card, one card open at a time", async ({ page }) => {
  await page.goto("/careers");
  const togs = page.locator(".cr-tog");
  await expect(togs.nth(0)).toHaveAttribute("aria-expanded", "true");
  await expect(togs.nth(1)).toHaveAttribute("aria-expanded", "false");
  await page.locator(".cr-row", { hasText: "Accounting Interns" }).click();
  await expect(togs.nth(1)).toHaveAttribute("aria-expanded", "true");
  await expect(togs.nth(0)).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#role-intern")).toBeFocused();
  await expect(page.locator("#role-intern")).toBeInViewport();
  // Closed details are skipped by Tab and screen readers.
  await expect(page.locator("#cr-rb0")).toHaveAttribute("inert", "");
  await togs.nth(1).click();
  await expect(togs.nth(1)).toHaveAttribute("aria-expanded", "false");
});

test("careers: application dialog keyboard flow", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard checks run on desktop");
  await page.route("**/api/careers/apply", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }));
  await page.goto("/careers");
  const opener = page.locator("#role-intern .sv-btn-p");
  await page.locator(".cr-tog").nth(1).click();
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Apply to FixIT" });
  await expect(dialog).toBeVisible();
  await expect(page.locator("#cr-f-name")).toBeFocused();
  await expect(page.locator("#cr-f-role")).toHaveValue("intern");

  // Tab wraps inside the dialog.
  await page.locator(".sv-modal .sv-x").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".sv-modal button[type=submit]")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".sv-modal .sv-x")).toBeFocused();

  // Empty submit: inline errors, focus on the first invalid field.
  await page.locator(".sv-modal button[type=submit]").click();
  await expect(page.locator("#cr-f-name")).toBeFocused();
  await expect(page.locator("#cr-f-name")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#cr-e-cv")).toHaveText(/PDF or Word/);

  // Wrong file type is refused.
  await page.locator("#cr-f-name").fill("Test Applicant");
  await page.locator("#cr-f-email").fill("applicant@example.com");
  await page.locator("#cr-f-phone").fill("+1 321 555 0100");
  await page.locator("#cr-f-years").fill("2");
  await page.locator("#cr-f-expected").fill("Negotiable");
  await page.locator("#cr-f-cv").setInputFiles({ name: "cv.png", mimeType: "image/png", buffer: Buffer.from("x") });
  await page.locator(".sv-modal button[type=submit]").click();
  await expect(page.locator("#cr-f-cv")).toBeFocused();
  await expect(page.locator("#cr-e-cv")).toBeVisible();

  await page.locator("#cr-f-cv").setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") });
  await expect(page.locator(".cr-file")).toContainText("cv.pdf");
  await page.locator(".sv-modal button[type=submit]").click();
  await expect(page.getByRole("heading", { name: "Application sent" })).toBeFocused();
  await expect(page.getByRole("dialog", { name: "Application sent" })).toContainText("Accounting Interns");

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("careers: dialog closes on backdrop click", async ({ page }) => {
  await page.goto("/careers");
  await page.getByRole("button", { name: "Start an application" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator("#cr-f-role")).toHaveValue("exec");
  await page.locator(".sv-modal-bg").click({ position: { x: 5, y: 5 } });
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("careers: office clocks show the local time and working hours", async ({ page }) => {
  await page.goto("/careers");
  const cards = page.locator(".cr-o");
  await expect(cards).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    const card = cards.nth(i);
    const tz = (await card.getAttribute("data-clock-tz"))!;
    await expect(card.locator("[data-clock-time]")).not.toHaveText("--:--");
    const shown = await card.locator("[data-clock-time]").textContent();
    const expected = await page.evaluate((z) => {
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: z }).format(now);
      const hr = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: z }).format(now));
      const day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: z }).format(now);
      return { time, on: hr >= 9 && hr < 18 && day !== "Sat" && day !== "Sun" };
    }, tz);
    expect(shown).toBe(expected.time);
    await expect(card.locator("[data-clock-state]")).toHaveText(expected.on ? "Working hours" : "After hours");
  }
  await expect(page.locator(".cr-time").first()).toContainText("Local time in Miami Lakes:");
});

test("careers: pause motion and reduced motion stop the loops", async ({ page }) => {
  await page.goto("/careers");
  await page.locator("[data-pause-motion]").click();
  const states = await page.locator(".fx-hl-arc, .fx-float, .fx-bigmark").evaluateAll((els) => els.map((el) => getComputedStyle(el).animationPlayState));
  expect(states.every((s) => s === "paused")).toBe(true);
  await page.locator("[data-pause-motion]").click(); // leave the stored preference off for other tests

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const names = await page.locator(".fx-hl-arc, .fx-hl-breathe, .fx-float, .fx-bigmark, .sv-halo").evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
  expect(names.every((n) => n === "none")).toBe(true);
});

test("careers: footer links to Careers as the current page", async ({ page }) => {
  await page.goto("/careers");
  await expect(page.locator("footer a[aria-current=page]")).toHaveText("Careers");
  await expect(page.locator("header [aria-current=page]")).toHaveCount(0);
});

test("careers: mobile drawer has Careers and See open roles", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/careers");
  await page.getByRole("button", { name: "Open menu" }).click();
  const drawer = page.getByRole("dialog", { name: "Menu" });
  await expect(drawer.getByRole("link", { name: "Careers" })).toHaveAttribute("aria-current", "page");
  await drawer.getByRole("link", { name: "See open roles" }).click();
  await expect(drawer).toHaveCount(0);
  await expect(page).toHaveURL(/#roles$/);
});

test("careers: JobPosting data and the old URL", async ({ page, request }) => {
  await page.goto("/careers");
  const json = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(json.map((j: { title: string }) => j.title)).toEqual(["Accounts Executive", "Accounting Interns"]);
  for (const j of json) {
    expect(j["@type"]).toBe("JobPosting");
    expect(j.hiringOrganization.name).toBe("FixIT Consul-Tech");
    expect(j.jobLocation.address.addressLocality).toBe("Miami Lakes");
    expect(j.description).not.toMatch(/Confirm/);
    expect(j).not.toHaveProperty("datePosted");
  }
  const r = await request.get("/career-2", { maxRedirects: 0 });
  expect(r.status()).toBe(301);
  expect(r.headers().location).toBe("/careers");
});

test("/api/careers/apply checks fields, file type and spam trap", async ({ request }) => {
  const ip = { "x-forwarded-for": "203.0.113." + Math.floor(Math.random() * 250) };
  const good = {
    role: "exec",
    name: "Test Applicant",
    email: "applicant@example.com",
    phone: "+1 321 555 0100",
    years: "3",
    current: "",
    expected: "Negotiable",
  };
  const empty = await request.post("/api/careers/apply", { headers: ip, multipart: { role: "nope" } });
  expect(empty.status()).toBe(422);
  const body = await empty.json();
  expect(Object.keys(body.fields)).toEqual(expect.arrayContaining(["role", "name", "email", "phone", "years", "expected", "cv"]));

  const fake = await request.post("/api/careers/apply", {
    headers: ip,
    multipart: { ...good, cv: { name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("not a pdf") } },
  });
  expect(fake.status()).toBe(422);
  expect((await fake.json()).fields.cv).toMatch(/PDF or Word/);

  const trap = await request.post("/api/careers/apply", { headers: ip, multipart: { ...good, website: "http://spam.example" } });
  expect(trap.status()).toBe(200);

  // A valid application: accepted when a destination is set; 503 in production while it isn't.
  const real = await request.post("/api/careers/apply", {
    headers: ip,
    multipart: { ...good, cv: { name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") } },
  });
  expect([200, 503]).toContain(real.status());
});

/* ------------------------------------------------------------------ consultation dialog */

async function axeDialog(page: Page) {
  const results = await new AxeBuilder({ page })
    .include(".cs-root")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  return results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(" | ")}`);
}

test("consultation: keyboard run-through, errors, Back keeps values, sent state", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard checks run on desktop");
  await page.emulateMedia({ reducedMotion: "reduce" }); // axe sees final colours
  let posted: Record<string, unknown> | null = null;
  await page.route("**/api/consultation", async (r) => {
    posted = r.request().postDataJSON();
    await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Schedule a call" });
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Schedule a free consultation." });
  await expect(dialog).toBeVisible();
  await expect(page.locator("#cs-h0")).toBeFocused();
  await expect(page.locator(".cs-kick")).toHaveText("Step 1 of 3 · About you");
  expect(await axeDialog(page)).toEqual([]);

  // No errors while typing; Continue with empty fields shows them and focuses the first.
  await page.keyboard.press("Tab");
  await expect(page.locator("#cs-name")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#cs-name")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#cs-e-name")).toHaveText("Enter your full name.");
  await expect(page.locator("#cs-e-email")).toHaveText("Enter a work email, like you@company.com.");
  await expect(page.locator("#cs-name")).toBeFocused();
  await page.keyboard.type("Jane Smith");
  await expect(page.locator("#cs-e-name")).toHaveCount(0); // clears as soon as the field changes
  await page.locator("#cs-email").fill("jane@acme.com");
  await page.keyboard.press("Enter");

  await expect(page.locator("#cs-h1")).toBeFocused();
  await expect(page.locator(".cs-kick")).toHaveText("Step 2 of 3 · Your business");
  await page.locator("#cs-company").fill("Acme Inc.");
  await page.locator("#cs-company").press("Enter");
  await expect(page.locator("#cs-e-size")).toHaveText("Choose your company size.");
  await expect(page.locator("#cs-size-0")).toBeFocused();
  await page.keyboard.press("Space");
  await page.locator(".cs-card", { hasText: "$1M–$5M" }).click();

  // Back keeps every value; the completed progress label jumps back too.
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.locator("#cs-h0")).toBeFocused();
  await expect(page.locator("#cs-name")).toHaveValue("Jane Smith");
  await page.locator("#cs-email").press("Enter");
  await expect(page.locator("#cs-company")).toHaveValue("Acme Inc.");
  await expect(page.locator("#cs-size-0")).toBeChecked();
  await page.locator("#cs-company").press("Enter");

  await expect(page.locator("#cs-h2")).toBeFocused();
  await page.getByRole("button", { name: /About you/ }).click();
  await expect(page.locator("#cs-h0")).toBeFocused();
  await page.locator("#cs-name").press("Enter");
  await page.locator("#cs-company").press("Enter");
  await expect(page.locator("#cs-h2")).toBeFocused();
  await expect(page.locator(".cs-p")).toHaveText(/Request consultation/);
  await page.locator(".cs-p").click();
  await expect(page.locator("#cs-e-services")).toHaveText("Choose at least one service.");
  await page.locator(".cs-card", { hasText: "CFO & Advisory" }).click();
  await page.locator("#cs-msg").fill("Books are behind.");
  await expect(page.locator("#cs-msg-c")).toHaveText("17 / 500");
  expect(await axeDialog(page)).toEqual([]);
  await page.locator("#cs-msg").press("Tab");
  await page.locator(".cs-p").press("Enter");

  await expect(page.getByRole("heading", { name: "Consultation requested" })).toBeFocused();
  await expect(page.locator(".cs-kick")).toHaveText("All done");
  await expect(page.getByRole("status")).toContainText("We’ll email jane@acme.com");
  await expect(page.locator(".cs-sum")).toContainText("Acme Inc.");
  await expect(page.locator(".cs-sum")).toContainText("$1M–$5M");
  expect(posted).toMatchObject({ name: "Jane Smith", email: "jane@acme.com", company: "Acme Inc.", size: "1–10 people", turnover: "$1M–$5M", services: ["CFO & Advisory"], preferredContact: "Email", source: "/" });
  expect(await axeDialog(page)).toEqual([]);

  await page.getByRole("button", { name: "Back to the site" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("consultation: Tab stays inside the dialog", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard checks run on desktop");
  await page.goto("/careers");
  await page.getByRole("button", { name: "Schedule a call" }).click();
  await page.locator(".cs-p").focus();
  await page.keyboard.press("Tab");
  await expect(page.locator(".cs-call")).toBeFocused(); // first stop: the side panel phone link
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".cs-p")).toBeFocused();
});

test("consultation: CTA email box prefills Work email", async ({ page }) => {
  await page.goto("/");
  await page.locator("#fx-cta-email").fill("owner@shop.com");
  await page.locator("#fx-cta-email").press("Enter");
  await expect(page.locator("#cs-email")).toHaveValue("owner@shop.com");
  await expect(page.locator("input[name=services]:checked")).toHaveCount(0);
});

test("consultation: a failed request keeps everything typed", async ({ page }) => {
  await page.route("**/api/consultation", (r) => r.abort());
  await page.goto("/services/tax-preparation-filing");
  await page.locator(".sv-hero .sv-btn-p").click();
  await page.locator("#cs-name").fill("Jane Smith");
  await page.locator("#cs-email").fill("jane@acme.com");
  await page.locator(".cs-p").click();
  await page.locator("#cs-company").fill("Acme Inc.");
  await page.locator(".cs-chip", { hasText: "11–50 people" }).click();
  await page.locator(".cs-card", { hasText: "$5M+" }).click();
  await page.locator(".cs-p").click();
  await page.locator(".cs-p").click();
  await expect(page.locator(".cs-neterr")).toContainText("We couldn’t send that.");
  await expect(page.locator("#cs-h2")).toBeVisible();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.locator("#cs-company")).toHaveValue("Acme Inc.");
});

test("consultation: mobile drawer opens the full-screen sheet", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("button", { name: /Schedule/ }).click();
  const dlg = page.locator(".cs-dlg");
  await expect(dlg).toBeVisible();
  const box = (await dlg.boundingBox())!;
  expect(box.width).toBe(390);
  await expect(page.locator(".cs-x-m")).toBeVisible();
  const overflow = await page.evaluate(() => document.querySelector(".cs-dlg")!.scrollWidth - document.querySelector(".cs-dlg")!.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await page.locator(".cs-x-m").click();
  await expect(page.getByRole("dialog", { name: /consultation/ })).toHaveCount(0);
});

test("consultation: loops stop under reduced motion and when closed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".cs-root")).toHaveCount(0); // closed = not mounted, nothing runs
  await page.locator(".fx-hero .fx-btn-p").first().click();
  const names = await page.locator(".cs-halo, .cs-spin, .cs-spin-s").evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
  expect(names.every((n) => n === "none")).toBe(true);
});

test("/api/consultation validates input and drops the spam trap", async ({ request }) => {
  const headers = { "x-forwarded-for": "198.51.100." + Math.floor(Math.random() * 250) };
  const bad = await request.post("/api/consultation", { headers, data: { name: "A" } });
  expect(bad.status()).toBe(422);
  expect(Object.keys((await bad.json()).fields)).toEqual(expect.arrayContaining(["email", "company", "size", "turnover", "services"]));
  const good = { name: "Test", email: "test@example.com", company: "Test Co", size: "1–10 people", turnover: "$100K–$500K", services: ["CFO & Advisory"], source: "playwright" };
  const trap = await request.post("/api/consultation", { headers, data: { ...good, company_url: "http://spam.example" } });
  expect(trap.status()).toBe(200);
  const ok = await request.post("/api/consultation", { headers, data: good });
  expect(ok.status()).toBe(200);
});
