const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const path = require("path");

const outDir = process.argv[2] || ".";

(async () => {
  const browser = await chromium.launch();

  // Accessibility scans
  for (const route of ["/", "/consultation"]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page }).analyze();
    console.log(`\n=== Axe results for ${route} (${results.violations.length} violations) ===`);
    for (const v of results.violations) {
      console.log(`- [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodes)`);
      for (const n of v.nodes.slice(0, 3)) {
        console.log(`    target: ${n.target.join(", ")}`);
      }
    }
    await page.close();
  }

  // Mobile nav open state
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.getByLabel("Open menu").click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, "mobile-nav-open.png") });
    await page.close();
  }

  // Form validation error state
  {
    const page = await browser.newPage({ viewport: { width: 430, height: 1000 } });
    await page.goto("http://localhost:3000/consultation", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Book My Free Consultation" }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, "form-error-state.png") });
    await page.close();
  }

  // Form success state
  {
    const page = await browser.newPage({ viewport: { width: 430, height: 1000 } });
    await page.goto("http://localhost:3000/consultation", { waitUntil: "networkidle" });
    await page.getByRole("textbox", { name: "Full name" }).fill("Jordan Rivera");
    await page.getByRole("textbox", { name: "Email" }).fill("jordan@example.com");
    await page.getByRole("textbox", { name: "Phone" }).fill("555-123-4567");
    await page.getByRole("textbox", { name: "What would you like help with?" }).fill("Uneven skin tone and some breakouts along my jawline.");
    await page.getByRole("radio", { name: "Email" }).click({ force: true });
    await page.getByRole("button", { name: "Book My Free Consultation" }).click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, "form-success-state.png") });
    await page.close();
  }

  await browser.close();
})();
