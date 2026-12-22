// Films index.html. Usage: node render.mjs [--stills 1,5,9] [--from 0 --to 10 --out part.mp4]
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { extname } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const here = new URL("./", import.meta.url), FPS = 60, arg = (n) => { const i = process.argv.indexOf("--" + n); return i < 0 ? null : process.argv[i + 1]; };
const types = { ".html": "text/html", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
const server = createServer((q, r) => { const u = new URL("." + q.url.split("?")[0].replace(/\.\./g, ""), here); if (!types[extname(u.pathname)] || !existsSync(u)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[extname(u.pathname)] }); r.end(readFileSync(u)); }).listen(0);
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
page.on("pageerror", (e) => { console.error(e); process.exit(1); });
await page.goto(`http://localhost:${server.address().port}/index.html?v=${arg("v")||"b"}`);
const cdp = await page.context().newCDPSession(page);
const total = await page.evaluate(() => window.ready), shot = (t) => page.evaluate((x) => window.seek(x), t).then(() => cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 97, optimizeForSpeed: true, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 2 } })).then((r) => Buffer.from(r.data, "base64"));
if (arg("stills")) for (const t of arg("stills").split(",")) writeFileSync(new URL(`still-${t.padStart(5, "0")}.jpg`, here), await shot(Number(t)));
else {
  const a = Math.round(Number(arg("from") || 0) * FPS), b = arg("to") ? Math.round(Number(arg("to")) * FPS) : Math.round(total * FPS);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "15", "-preset", "veryfast", "-threads", "1", new URL(arg("out") || "film.mp4", here).pathname], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = a; f < b; f++) if (!ff.stdin.write(await shot(f / FPS))) await new Promise((r) => ff.stdin.once("drain", r));
  ff.stdin.end(); await new Promise((r) => ff.on("close", r));
}
await browser.close(); server.close(); console.log(total.toFixed(2));
