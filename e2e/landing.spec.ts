import { expect, test } from "@playwright/test";

test.describe("landing page", () => {
  test("the wall is ranked by likes, highest first", async ({ page }) => {
    await page.goto("/en");
    const likes = await page
      .locator("#wall ol > li")
      .evaluateAll((tiles) =>
        tiles.map((tile) => tile.querySelector(".font-mono")?.textContent?.replace(/likes/, "").trim() ?? ""),
      );
    const values = likes.map((v) => parseFloat(v) * (v.endsWith("K") ? 1000 : 1));
    expect(values.length).toBeGreaterThan(5);
    expect(values).toEqual([...values].sort((a, b) => b - a));
  });

  test("country picker swaps the panel", async ({ page }) => {
    await page.goto("/en");
    const section = page.locator("#countries");
    const nigeria = section.getByRole("button", { name: "Nigeria" });

    await expect(section.getByRole("button", { name: "Ghana" })).toHaveAttribute("aria-pressed", "true");
    await nigeria.click();
    await expect(nigeria).toHaveAttribute("aria-pressed", "true");
    await expect(section.getByText("Lagos, Nigeria")).toBeVisible();
    await expect(section.getByText("Ankara", { exact: true })).toBeVisible();
  });

  test("creator tabs follow the ARIA tabs pattern", async ({ page }) => {
    await page.goto("/en");
    const newTab = page.getByRole("tab", { name: "New" });
    const featuredTab = page.getByRole("tab", { name: "Featured" });

    await expect(page.getByRole("tabpanel")).toContainText("Yaa A.");
    await newTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(featuredTab).toBeFocused();
    await expect(featuredTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Kwame M.");
  });

  test("creator tabs mirror arrow keys in Arabic", async ({ page }) => {
    await page.goto("/ar");
    await page.getByRole("tab", { name: "الجدد" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("tab", { name: "المميَّزون" })).toHaveAttribute("aria-selected", "true");
  });

  test("mobile menu exposes its state", async ({ page, isMobile }) => {
    test.skip(!isMobile, "menu button only exists on small screens");
    await page.goto("/en");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  });

  for (const locale of ["en", "fr", "ar"]) {
    test(`no horizontal scroll in ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }
});
