import { expect, test } from "@playwright/test";

test("a case can be opened, shared, revisited and exited through browser history", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View selected work" }).click();
  await expect(page).toHaveURL(/#work$/);
  await page.getByRole("link", { name: /HARI.*Read case study/i }).click();
  await expect(page).toHaveURL(/\/work\/hari$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("HARI");
  await expect(page.getByRole("link", { name: /launch investigation/i })).toHaveAttribute("href", "https://hari-keycard-investigation.vercel.app/");
  await page.goBack();
  await expect(page).toHaveURL(/#work$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/work\/hari$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("HARI");
});

test("the quick index supports keyboard search, escape and navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open quick index" }).click();
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open quick index" })).toBeFocused();
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("education");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#about$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the fold exposes its section drawing with reduced motion and without WebGL", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type.startsWith("webgl") || type === "experimental-webgl" ? null : Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto("/");
  await page.getByRole("button", { name: /inspect fold/i }).click();
  const slider = page.getByRole("slider", { name: /drawing reveal/i });
  await slider.focus();
  await page.keyboard.press("End");
  await expect(slider).toHaveValue("100");
  await page.getByRole("button", { name: /close inspection/i }).click();
  await expect(slider).toHaveCount(0);
});

test("the guided brief validates inputs and hands a draft to the visitor's email app", async ({ page }) => {
  await page.goto("/#contact");
  await page.locator("#contact").getByText("Start a project brief", { exact: true }).click();
  await page.getByRole("button", { name: /prepare email draft/i }).click();
  await expect(page.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Your name").fill("Sample visitor");
  await page.getByLabel("What would you like to build?").fill("A scheduling tool for a community workshop.");
  await page.getByRole("button", { name: /prepare email draft/i }).click();
  const draft = page.getByRole("link", { name: /open in email app/i });
  await expect(draft).toHaveAttribute("href", /^mailto:hiitsarnav@gmail\.com\?/);
  expect(decodeURIComponent((await draft.getAttribute("href"))!)).toContain("community workshop");
});

test("CV downloads as the tracked PDF and preview navigation stays within the viewport", async ({ page, request }) => {
  await page.goto("/");
  const pendingDownload = page.waitForEvent("download");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact" }).focus();
  await page.locator("header a[download]").click();
  expect((await pendingDownload).suggestedFilename()).toBe("Arnav-Bhushan-CV.pdf");
  const response = await request.get("/resume.pdf");
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const width of [320, 375, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("essential content and case links render without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bhushan");
  await expect(page.locator("#about")).toContainText("University College Cork");
  await expect(page.locator("#contact a[href^='mailto:']").first()).toBeVisible();
  await page.getByRole("link", { name: /LastingWords.*Read case study/i }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("LastingWords");
  await context.close();
});


test("both Lab instruments redraw their geometry and return focus on close", async ({ page }) => {
  await page.goto("/#lab");
  const lab = page.locator("#lab");
  for (const [name, input, shapes] of [
    ["Digital Genome", "Phase", "polyline"],
    ["Fold press", "Twist", "polygon"],
  ]) {
    const launch = lab.getByRole("button", { name: new RegExp(name, "i") });
    await launch.click();
    const range = lab.getByRole("slider", { name: new RegExp(input) });
    const shape = lab.locator("svg " + shapes).first();
    await expect(shape).toBeAttached();
    const initial = await shape.getAttribute("points");
    await range.focus();
    await page.keyboard.press("ArrowRight");
    await expect(shape).not.toHaveAttribute("points", initial!);
    await lab.getByRole("button", { name: /close/i }).click();
    await expect(launch).toBeFocused();
  }
});

test("archive entries and technical inspection can be read with the keyboard", async ({ page }) => {
  await page.goto("/#archive");
  const forest = page.locator("#archive details").filter({ hasText: "Watch the Forest" });
  await forest.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(forest).toHaveAttribute("open", "");
  await page.goto("/work/lastingwords");
  const flow = page.getByRole("group", { name: /trace a message/i });
  await flow.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(flow.getByRole("radio").nth(1)).toBeChecked();
});

test("the services link opens the brief and the evidence desk exposes real selectable artifacts", async ({ page }) => {
  await page.goto("/#services");
  await page.getByRole("link", { name: "Start a project brief" }).click();
  await expect(page).toHaveURL(/#project-brief$/);
  await expect(page.getByLabel("Your name")).toBeVisible();
  await page.goto("/work/hari");
  const desk = page.locator("details").filter({ hasText: "Inspect the exhibits" });
  await desk.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(desk.getByRole("radio").first()).toBeChecked();
  await desk.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(desk.getByRole("heading", { name: "The case can wait." })).toBeVisible();
  await desk.locator("summary").click();
  await expect(desk.getByRole("group")).toHaveCount(0);
});
