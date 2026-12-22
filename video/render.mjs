// Renders index.html + tools.json to showreel.mp4 and showreel.gif.
// Needs Playwright (Chromium) and ffmpeg. Usage: node render.mjs [--stills 1,5,9]
import { createServer } from "node:http";
import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { spawn, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { extname } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const here = new URL("./", import.meta.url), FPS = 30;
const types = { ".html": "text/html", ".json": "application/json", ".woff2": "font/woff2" };
const files = new Set(["/index.html", "/tools.json", "/fonts/bricolage.woff2", "/fonts/dm-mono.woff2"]);
const server = createServer((q, r) => { if (!files.has(q.url)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[extname(q.url)] }); r.end(readFileSync(new URL("." + q.url, here))); }).listen(0);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => { console.error(e); process.exit(1); });
await page.goto(`http://localhost:${server.address().port}/index.html`);
const total = await page.evaluate(() => window.ready);
if (total > 30) { console.error(`The video would be ${total.toFixed(1)} s. Keep it at 30 or less: lower "tool" in tools.json.`); process.exit(1); }
const shot = (t) => page.evaluate((x) => window.seek(x), t).then(() => page.screenshot({ type: "jpeg", quality: 92 }));
const i = process.argv.indexOf("--stills");
if (i > -1) { for (const t of process.argv[i + 1].split(",")) writeFileSync(new URL(`still-${t}.jpg`, here), await shot(Number(t))); }
else {
  const out = (n) => new URL(n, here).pathname;
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-movflags", "+faststart", out("tmp.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = 0; f < Math.round(total * FPS); f++) { const b = await shot(f / FPS); if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once("drain", r)); }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on("close", r));
  if (code) process.exit(code);
  renameSync(out("tmp.mp4"), out("showreel.mp4"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", out("showreel.mp4"), "-vf", "fps=15,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle", out("showreel.gif")]);
}
await browser.close(); server.close();
console.log(`Done. ${total.toFixed(1)} seconds.`);
