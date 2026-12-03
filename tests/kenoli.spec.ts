import { test, expect } from "@playwright/test";

test.describe("Kenoli Beauty Lounge", () => {
  test("renders the core page and primary CTA", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Kenoli Beauty Lounge/);
    await expect(page.getByRole("heading", { name: /A new chapter in fashion begins/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Book an appointment/i }).first()).toBeVisible();
  });

  test("filters the gallery", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Bridal", exact: true }).click();
    await expect(page.getByText("A quiet bridal glow")).toBeVisible();
    await expect(page.getByText("The ritual of care")).not.toBeVisible();
  });

  test("opens and closes FAQ items", async ({ page }) => {
    await page.goto("/");
    const question = page.getByRole("button", { name: /How can I enquire about an appointment/i });
    await question.click();
    await expect(page.getByText(/Use the appointment form on this page/)).toBeVisible();
    await question.click();
    await expect(page.getByText(/Use the appointment form on this page/)).not.toBeVisible();
  });

  test("shows required appointment validation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Prepare WhatsApp enquiry/i }).click();
    await expect(page.getByText("Please share your name.")).toBeVisible();
    await expect(page.getByText("Choose a service category.")).toBeVisible();
  });

  test("creates a distinct WhatsApp message for each service and option", async ({ page }) => {
    await page.goto("/");

    const categoryMessages = await page.locator(".service-card .service-footer a").evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get("text") ?? "")
    );
    expect(categoryMessages).toHaveLength(3);
    expect(new Set(categoryMessages).size).toBe(3);
    expect(categoryMessages[0]).toContain("hair services");
    expect(categoryMessages[1]).toContain("skin services");
    expect(categoryMessages[2]).toContain("makeup services");

    const optionMessages: string[] = [];
    for (const index of [0, 1, 2]) {
      await page.locator(".service-card").nth(index).hover();
      const messages = await page.locator(".service-option-list a").evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get("text") ?? "")
      );
      optionMessages.push(...messages);
    }

    expect(optionMessages).toHaveLength(12);
    expect(new Set(optionMessages).size).toBe(12);
    expect(optionMessages[0]).toContain("hair styling");
    expect(optionMessages[4]).toContain("skin consultation");
    expect(optionMessages[8]).toContain("bridal makeup");
  });
});
