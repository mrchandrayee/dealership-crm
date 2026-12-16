import { expect, test } from "@playwright/test";

test.describe("DealerOS customer-facing prototype", () => {
  test("loads the workspace and opens guided testing", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Good evening/ })).toBeVisible();

    await page.getByRole("button", { name: /Launch guided test/ }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading", { name: /Choose how you want to test DealerOS/ })).toBeVisible();
    await dialog.getByLabel("Testing role").selectOption("Sales Manager");
    await dialog.getByRole("button", { name: /Capture an enquiry/ }).click();
    await expect(page.getByRole("heading", { name: "Lead management" })).toBeVisible();
  });

  test("creates an enquiry and shows it in the lead queue", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Add enquiry" }).first().click();
    await page.getByLabel("Customer name").fill("Aarav E2E QA");
    await page.getByLabel("Mobile number").fill("9876501234");
    await page.getByLabel("Interested vehicle").selectOption("Tata Nexon EV");
    await page.getByRole("button", { name: /Save enquiry/ }).click();
    await expect(page.getByText("Aarav E2E QA")).toBeVisible();
    await expect(page.getByText(/New enquiry added to the lead queue/)).toBeVisible();
  });

  test("progresses a customer deal and records the next stage", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Deal workspace", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Move every deal forward." })).toBeVisible();
    await page.getByRole("button", { name: /Log first contact/ }).click();
    await expect(page.getByText("Contacted", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Activity history" }).click();
    await expect(page.getByText("Customer contacted")).toBeVisible();
  });

  test("opens integration and SaaS product areas", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Integrations", exact: true }).click();
    await expect(page.getByRole("heading", { name: /Integrations that make DealerOS work/ })).toBeVisible();
    await page.getByRole("button", { name: /Run sample API test/ }).click();
    await expect(page.getByText(/Local simulator/)).toBeVisible();

    await page.getByRole("button", { name: "SaaS Console", exact: true }).click();
    await expect(page.getByRole("heading", { name: /One product\. Multiple dealerships/ })).toBeVisible();
  });

  test("records a persona-based manual review in Quality Lab", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Quality Lab", exact: true }).click();
    await expect(page.getByRole("heading", { name: /Test DealerOS like a real dealership team/ })).toBeVisible();
    await page.getByRole("button", { name: /Low-vision team member/ }).click();
    await page.getByRole("button", { name: /Responsive & accessibility review/ }).click();
    await page.getByRole("button", { name: /Start this test/ }).click();
    await expect(page.getByRole("heading", { name: /Good evening/ })).toBeVisible();
    await page.getByRole("button", { name: "Quality Lab", exact: true }).click();
    await expect(page.getByText(/Active test/)).toBeVisible();
    await page.getByRole("button", { name: "Pass", exact: true }).first().click();
    await expect(page.getByText("25% reviewed")).toBeVisible();
  });

  test("keeps the key workspace usable on a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Good evening/ })).toBeVisible();
    await expect(page.getByRole("button", { name: /Launch guided test/ }).first()).toBeVisible();
    const layout = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, page: document.documentElement.scrollWidth, mainLeft: document.querySelector("main")?.getBoundingClientRect().left ?? -1, mainWidth: document.querySelector("main")?.getBoundingClientRect().width ?? 0 }));
    expect(layout.page, "page must not overflow horizontally").toBeLessThanOrEqual(layout.viewport);
    expect(layout.mainLeft, "main content must start at the mobile viewport edge").toBe(0);
    expect(layout.mainWidth, "main content must fit the mobile viewport").toBeLessThanOrEqual(layout.viewport);
    await page.getByRole("button", { name: /Launch guided test/ }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog").getByRole("button", { name: /Start with customer journey/ })).toBeVisible();
  });
});
