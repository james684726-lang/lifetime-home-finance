// Copies the real images and the hero video from the current website into public/images.
// Runs by itself before every build, or by hand: npm run images
// It does nothing once hero.mp4 is saved in the project. If the old site cannot be
// reached, the build continues with the files that are already here.
import { existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";

const SOURCE = process.env.IMAGE_SOURCE ?? "https://gushwork-lifetimehomefinance.vercel.app/images/";
const FOLDER = new URL("../public/images/", import.meta.url);
const FILES = [
  ["hero-coastal.png", "image/"],
  ["logo.png", "image/"],
  ["logo-footer.png", "image/"],
  ["favicon.png", "image/"],
  ["salem-portrait.jpg", "image/"],
  ["cta-bg-coastal.jpg", "image/"],
  ["hero.mp4", "video/"],
];

if (existsSync(new URL("hero.mp4", FOLDER))) {
  console.log("Images: real files already in place.");
} else {
  for (const [name, type] of FILES) {
    try {
      const res = await fetch(SOURCE + name, { signal: AbortSignal.timeout(60_000) });
      if (!res.ok || !(res.headers.get("content-type") ?? "").startsWith(type)) throw new Error(`status ${res.status}`);
      await writeFile(new URL(name, FOLDER), Buffer.from(await res.arrayBuffer()));
      console.log(`Images: saved ${name}`);
    } catch (error) {
      console.warn(`Images: could not copy ${name} (${error.message})`);
    }
  }
}
