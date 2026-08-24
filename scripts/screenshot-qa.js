const { chromium } = require("playwright");
const path = require("path");

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const pages = [
  { path: "/", name: "home" },
  { path: "/consultation", name: "consultation" },
];
const outDir = process.argv[2] || ".";

(async () => {
  const browser = await chromium.launch();
  for (const p of pages) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 1000 } });
      await page.goto(`http://localhost:3000${p.path}`, { waitUntil: "networkidle" });

      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 400) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(60);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);

      const file = path.join(outDir, `${p.name}-${width}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log("saved", file);
      await page.close();
    }
  }
  await browser.close();
})();
