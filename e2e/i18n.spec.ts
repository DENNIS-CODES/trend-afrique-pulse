import { expect, test } from "@playwright/test";

test.describe("locale routing", () => {
  for (const [header, expected] of [
    ["fr-GH,fr;q=0.9,en;q=0.8", "/fr"],
    ["ar-EG", "/ar"],
    ["de-DE,en;q=0.5", "/en"],
    ["sw-KE", "/en"],
  ] as const) {
    test(`redirects / to ${expected} for "${header}"`, async ({ request }) => {
      const response = await request.get("/", { headers: { "accept-language": header }, maxRedirects: 0 });
      expect(response.status()).toBe(307);
      expect(new URL(response.headers().location, "http://x").pathname).toBe(expected);
    });
  }

  test("unknown paths render a localised 404", async ({ page }) => {
    const response = await page.goto("/fr/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page introuvable");
  });
});

test.describe("languages", () => {
  test("English is left-to-right", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Stop guessing trends.");
  });

  test("Arabic is right-to-left with mirrored layout", async ({ page }) => {
    await page.goto("/ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("توقّف عن تخمين الصيحات.");

    // The first hero call-to-action sits to the right of the second in RTL.
    const ctas = page.locator("#main section").first().locator("a");
    const [first, second] = [await ctas.nth(0).boundingBox(), await ctas.nth(1).boundingBox()];
    expect(first!.x).toBeGreaterThan(second!.x);
  });

  test("language switcher moves between locales", async ({ page, isMobile }) => {
    await page.goto("/en");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("link", { name: "Français" }).locator("visible=true").click();
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Arrêtez de deviner les tendances.");
    // CSS locator: on mobile the switcher sits in the (closed) menu, hidden from role queries.
    await expect(page.locator('a[hreflang="fr"]').first()).toHaveAttribute("aria-current", "page");
  });

  test("numbers and country names follow the locale", async ({ page }) => {
    await page.goto("/fr#countries");
    const panel = page.locator("#countries");
    await expect(panel.getByRole("button", { name: "Afrique du Sud" })).toBeVisible();
    // French puts a narrow no-break space before the percent sign.
    await expect(panel.getByText(/\+28\s%/)).toBeVisible();
  });
});
