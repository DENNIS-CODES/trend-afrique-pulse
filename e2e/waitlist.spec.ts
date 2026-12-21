import { expect, test } from "@playwright/test";

test.describe("waitlist form", () => {
  test("shows a localised error for an invalid address", async ({ page }) => {
    await page.goto("/fr#waitlist");
    await page.getByLabel("Adresse e-mail").fill("pas-un-email");
    await page.getByRole("button", { name: "Demander l'accès" }).click();
    // Not getByRole("alert"): Next.js renders its own route announcer with that role.
    await expect(page.locator("#waitlist-error")).toHaveText(/Saisissez une adresse e-mail valide/);
    await expect(page.getByLabel("Adresse e-mail")).toHaveAttribute("aria-invalid", "true");
  });

  test("confirms a valid signup", async ({ page }) => {
    await page.goto("/en#waitlist");
    await page.getByLabel("Email address").fill("designer@example.com");
    await page.getByRole("button", { name: "Request access" }).click();
    await expect(page.getByRole("status")).toHaveText(/You're on the list/);
  });

  test("works without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/en#waitlist");
    await page.getByLabel("Email address").fill("designer@example.com");
    await page.getByRole("button", { name: "Request access" }).click();
    await expect(page.getByRole("status")).toHaveText(/You're on the list/);
    await context.close();
  });
});
