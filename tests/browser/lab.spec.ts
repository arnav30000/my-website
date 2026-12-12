import { expect, test } from "@playwright/test";

test("each Lab instrument changes its drawing and returns focus on close", async ({
  page,
}) => {
  await page.goto("/#lab");
  const lab = page.getByRole("region", { name: "The Lab." });

  for (const [name, sliderName, drawingSelector] of [
    ["Digital Genome", "Phase", "polyline"],
    ["Fold press", "Spacing", "polygon"],
  ]) {
    const choice = lab.getByRole("button", { name: new RegExp(name) });
    await choice.click();
    const drawing = lab.getByRole("img").locator(drawingSelector).first();
    const initial = await drawing.getAttribute("points");
    await lab
      .getByRole("slider", { name: sliderName, exact: true })
      .press("ArrowRight");
    await expect(drawing).not.toHaveAttribute("points", initial!);
    await lab.getByRole("button", { name: "Close", exact: true }).click();
    await expect(choice).toBeFocused();
    await expect(choice).toHaveAttribute("aria-expanded", "false");
  }
});
