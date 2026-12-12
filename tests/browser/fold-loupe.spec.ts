import { expect, test } from "@playwright/test";

test("the fold loupe respects pointer capability and reduced motion", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "networkidle" });
  const study = page.getByRole("figure").filter({ hasText: "Fold study / 001" });
  const stage = study.locator(":scope > div").first();
  const drawing = study.locator('img[src="/studies/fold-001-drawing.svg"]');
  await expect(drawing).toHaveCount(0);

  await stage.hover();
  if (isMobile) {
    await expect(drawing).toHaveCount(0);
  } else {
    await expect(drawing).toBeVisible();
  }

  await study.getByRole("button", { name: /inspect fold/i }).hover();
  await expect(drawing).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await stage.hover();
  await expect(drawing).toHaveCount(0);
});
