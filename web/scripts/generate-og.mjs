// يولّد صور المشاركة 1200×630 في public/og. شغّله بعد تغيير الشعار أو العناوين:
//   npm i --no-save playwright && node scripts/generate-og.mjs
// (نستخدم متصفحاً حقيقياً لأن next/og لا يشكّل الحروف العربية بشكل سليم)
import { mkdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const data = async (path, type) => `data:${type};base64,${(await readFile(new URL(path, import.meta.url))).toString("base64")}`;

const logo = await data("../src/assets/brand/logo-full.webp", "image/webp");
const work = (name) => data(`../src/assets/works/${name}.webp`, "image/webp");
const cards = [
  ["services", "خدمات التسويق والإعلان", "#f4f5f7", "#16171c", ["sign-poles", "poster-home-cam"]],
  ["advertising-signs", "تصميم لافتات إعلانية", "#f9c038", "#16171c", ["sign-poles"]],
  ["social-media-design", "تصميم سوشيال ميديا", "#ffffff", "#16171c", ["poster-ornament", "poster-mandi"]],
  ["web-design", "تصميم مواقع إلكترونية", "#394eaa", "#ffffff", ["amo-site-mobile", "molouk-site-mobile"]],
  ["portfolio", "أعمالنا", "#f4f5f7", "#16171c", ["poster-carpet", "poster-wanted"]],
  ["contact", "اطلب عرض سعر", "#f9c038", "#16171c", ["card"]],
];

const css = `*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:Alexandria;direction:rtl}
.band{position:absolute;inset:auto 0 0;height:110px;background:#16171c}.band i{position:absolute;inset:auto 0 34px;height:9px;background:#fff}
h1{position:absolute;right:64px;top:150px;width:590px;font-size:78px;line-height:1.3}p{position:absolute;right:64px;top:64px;font-size:32px;font-weight:600}
.row{position:absolute;left:60px;bottom:40px;display:flex;gap:64px;direction:ltr}.pole{position:relative;height:540px}.pole b{position:absolute;right:0;top:0;bottom:0;width:12px;background:linear-gradient(90deg,#8f949e,#f0f1f4 42%,#a4a8b2)}
.pole img{position:absolute;right:16px;top:44px;border:3px solid #16171c;object-fit:cover;object-position:top}`;
const font = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600;700&display=block">`;

await mkdir(new URL("../public/og/", import.meta.url), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const shoot = async (name, html) => {
  await page.setContent(`<!doctype html><html lang="ar">${font}<style>${css}</style><body>${html}</body></html>`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`../public/og/${name}.jpg`, import.meta.url).pathname, type: "jpeg", quality: 86 });
};

const cover = `<img src="${logo}" style="width:1200px;height:630px;object-fit:cover;object-position:50% 40%">`;
await shoot("home", cover);
await shoot("about", cover);
for (const [name, title, bg, ink, images] of cards) {
  const w = images.length > 1 ? 200 : 400;
  const poles = await Promise.all(images.map(async (i) => `<div class="pole" style="width:${w + 16}px"><b></b><img src="${await work(i)}" style="width:${w}px;height:${images.length > 1 ? (i.includes("mobile") ? 380 : 250) : 340}px"></div>`));
  await shoot(name, `<div style="position:absolute;inset:0;background:${bg};color:${ink}"><p>العالمية للدعاية والإعلان</p><h1>${title}</h1></div><div class="band"><i></i></div><div class="row">${poles.join("")}</div>`);
}
await browser.close();
