import puppeteer from "puppeteer-core";

const executablePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const url = "http://localhost:5173/";

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 },
];

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: `hero-${vp.name}.png`, fullPage: false });
  const metrics = await page.evaluate(() => {
    const section = document.querySelector("section[aria-labelledby='hero-heading']");
    const img = section?.querySelector("img");
    const fig = img?.closest("figure");
    const h1 = document.getElementById("hero-heading");
    const r = (el) => (el ? el.getBoundingClientRect().toJSON() : null);
    return {
      section: r(section),
      h1: r(h1),
      figure: r(fig),
      img: r(img),
      imgSrc: img?.currentSrc,
      imgNatural: img ? [img.naturalWidth, img.naturalHeight] : null,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      links: [...section.querySelectorAll("a")].map((a) => ({
        text: a.textContent.trim(),
        href: a.getAttribute("href"),
      })),
    };
  });
  console.log(vp.name, JSON.stringify(metrics, null, 2));
  await page.close();
}

await browser.close();
