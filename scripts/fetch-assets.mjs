// Downloads the original Blue Earth Village assets from the Wix CDN into
// assets/original (cache, not deployed), then writes web-sized copies:
// images to assets/images (imported by the pages, so Next bundles them once — keeping
// them out of /public stops every photo being deployed twice), videos and PDFs to /public.
// Run: `npm run fetch-assets`. Downloads and outputs that already exist are skipped.
import { mkdir, writeFile, access, copyFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const originals = join(projectRoot, "assets", "original");
const imagesDir = join(projectRoot, "assets", "images");
const publicDir = join(projectRoot, "public");

const media = (id) => `https://static.wixstatic.com/media/${id}`;
const video = (id, q) => `https://video.wixstatic.com/video/${id}/${q}/mp4/file.mp4`;
const doc = (id) => `https://www.blueearthvillage.com/_files/ugd/${id}.pdf`;

const images = {
  "brand/logo.png": "ccbffe_55227407776f494b80f2d733d4328cae~mv2.png",

  "home/yoga-shala.jpg": "ccbffe_090c94eb5a99442b9145bde8b49bfb29~mv2.jpg",
  "home/dutchdeco-house.jpeg": "ccbffe_8ebdc541dc71403580def840ba807517~mv2.jpeg",
  "home/gallery-1.jpg": "ccbffe_e22c236071e34e86848f052122ba274c~mv2.jpg",
  "home/gallery-2.jpg": "ccbffe_e84f00e1c2114dc3b73a8c270b3642f7~mv2.jpg",
  "home/jungle-gym-pool.jpeg": "ccbffe_353240ea5a86429188f9282660999138~mv2.jpeg",
  "home/jungle-huts.jpg": "ccbffe_e8c7151b8c5047f191a2b4309e49f8ac~mv2.jpg",

  "rooms/dutchdeco-1.jpeg": "ccbffe_5549f65aefdf48f892c897962b94164b~mv2.jpeg",
  "rooms/dutchdeco-2.jpeg": "ccbffe_57520c3af0f14c69927e72a8fea681fc~mv2.jpeg",

  "restaurant/group-food.jpg": "ccbffe_ac371f61003148008666e78fe4790bf1~mv2.jpg",
  // restaurant/food-frame.jpg (the hero poster) is a still taken from restaurant.mp4 at 1.8s, committed in /public.

  "training/sunset-yoga.jpg": "ccbffe_000ddd6b44db40198a42c75c09597be2~mv2.jpg",
  "training/pool-underwater.png": "ccbffe_3a1e9382b3a4492ea5da6e38fcef955f~mv2.png",

  "therapies/massage-view.png": "ccbffe_534322e3c955451bbd8fa6d11c82c112~mv2.png",
  "therapies/oxygenotherapy.jpg": "ccbffe_a73a73a0c874431fad9ccb697410d190~mv2.jpg",
  "therapies/meridian.jpg": "ccbffe_9ebefb9a4bbc49fa9741ec2453e8c1b7~mv2.jpg",
  "therapies/deep-tissue.jpg": "ccbffe_ab7d6873c7d04aaba9a575313e77ab7e~mv2.jpg",

  "workshops/yoga-view.png": "ccbffe_f3414160f9754768adf46d4cc993d0d3~mv2.png",
  "workshops/neck-shoulder.png": "ccbffe_ecd6808406f44d5ba2e87fcd0cce765d~mv2.png",
  "workshops/happy-hips.png": "ccbffe_453c093742f3450e82ee8eb3683bef82~mv2.png",
  "workshops/bliss-of-balance.png": "ccbffe_7a3ea45d59434180a663359e6adddcd7~mv2.png",
  "workshops/beyond-breathwork.png": "ccbffe_70786dc4545749b083408b440f67b04c~mv2.png",
  "workshops/yin-tcm.png": "ccbffe_18039d1411364a7ca5c35e5362d38a9a~mv2.png",

  "yin-ytt/video-poster.jpg": "ccbffe_f3150e013e3d4e30b51eee94d8ef9366f000.jpg",
  "yin-ytt/circle-class.jpeg": "ccbffe_a1191107b3b149c0810fec50ca03c826~mv2.jpeg",
  "yin-ytt/graduates.jpg": "ccbffe_b76b4552a4e1423b83654563b01994bf~mv2.jpg",
  "yin-ytt/namaste.jpg": "ccbffe_a20d5c81585440c4b44320d900a70901~mv2.jpg",
  "yin-ytt/rock-meditation.jpg": "ccbffe_f44a54ecc7764985890a306cba7d9772~mv2.jpg",
  "yin-ytt/petals-pose.jpg": "ccbffe_d6ef34018ae64afb86ffa39cffcaab30~mv2.jpg",
  "yin-ytt/yacep.png": "ccbffe_cebf6045d3664bda970de3d7cab35694~mv2.png",
  "yin-ytt/ocean-deck.jpg": "ccbffe_2267cad188df48dfa9796395d9e29735~mv2.jpg",

  "blog/pufferfish-art.jpg": "ccbffe_9bc0887530da4c9b8c49a37012ff7fb0~mv2.jpg",
  "blog/ocean-roots.jpg": "ccbffe_a53786a0a5f247528d41e208d68acae9~mv2.jpg",
  "blog/ocean-roots-2.png": "ccbffe_5cd728e1dc244f6dbbd9794d3b718106~mv2.png",
  "blog/ocean-roots-3.png": "ccbffe_7132fe2f9d984471833048e2c068ee89~mv2.png",
};

// Background videos: 720p is small for the restaurant loop; the Yin YTT loop is long, so 480p.
const videos = {
  "restaurant.mp4": video("ccbffe_35d105ec7ff14035b6a5a9f0625c3c85", "720p"),
  "yin-ytt.mp4": video("ccbffe_f3150e013e3d4e30b51eee94d8ef9366", "480p"),
};
// They play muted behind a dark overlay, so the audio is dropped and the picture encoded lean.
const videoArgs = {
  "restaurant.mp4": ["-vf", "fps=30", "-crf", "27"],
  "yin-ytt.mp4": ["-vf", "fps=24", "-crf", "32"],
};

const docs = {
  "restaurant-menu.pdf": doc("ccbffe_b75d65d57f1845ada36ef83513a43cf1"),
  "breakfast-menu.pdf": doc("ccbffe_fd282624c5ca488397662d652c862693"),
  "training.pdf": doc("ccbffe_1109662027df4250bcb39db15fb432cd"),
  "skin-care.pdf": doc("ccbffe_6a458ff5e5d4448a8e24bd79949d6b50"),
  "therapies.pdf": doc("ccbffe_79ca370aadda452abb78d9f01d1901bd"),
  "treatments.pdf": doc("ccbffe_5ce4e8989bd84fbd9772e3b4285555ac"),
};

// The workshop images are flyers; keep only their photo, without the baked-in title and small print.
// Fractions of the original image: [left, top, right, bottom].
const crops = {
  "workshops/neck-shoulder.png": [0, 0.125, 1, 1],
  "workshops/happy-hips.png": [0, 0.125, 1, 1],
  "workshops/bliss-of-balance.png": [0, 0.135, 1, 0.875],
  "workshops/beyond-breathwork.png": [0, 0.28, 1, 1],
  "workshops/yin-tcm.png": [0.2, 0.23, 0.8, 0.81],
};

// Graphics with real transparency or fine linework stay PNG; everything else becomes JPEG.
const keepPng = new Set(["brand/logo.png", "yin-ytt/yacep.png"]);
const MAX_EDGE = 2000;

const exists = (p) => access(p).then(() => true, () => false);
let failed = 0;

async function download(url, out) {
  if (await exists(out)) return true;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) {
    console.error(`✗ ${url} (${res.status})`);
    failed++;
    return false;
  }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log(`↓ ${out.slice(projectRoot.length + 1)}`);
  return true;
}

for (const [path, id] of Object.entries(images)) {
  const src = join(originals, "images", path);
  if (!(await download(media(id), src))) continue;

  const png = keepPng.has(path);
  const outPath = join(imagesDir, path.replace(/\.(png|jpe?g)$/, png ? ".png" : ".jpg"));
  if (await exists(outPath)) continue;
  await mkdir(dirname(outPath), { recursive: true });

  let pipeline = sharp(src).rotate();
  if (crops[path]) {
    const { width, height } = await sharp(src).metadata();
    const [l, t, r, b] = crops[path];
    const box = { left: Math.round(l * width), top: Math.round(t * height), width: Math.round((r - l) * width), height: Math.round((b - t) * height) };
    pipeline = sharp(await pipeline.extract(box).toBuffer());
  }
  pipeline = pipeline.resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
  if (png) await pipeline.png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(outPath);
  else await pipeline.flatten({ background: "#ffffff" }).jpeg({ quality: 78, mozjpeg: true, progressive: true }).toFile(outPath);
  console.log(`✓ ${outPath.slice(projectRoot.length + 1)}`);
}

for (const [name, url] of Object.entries(videos)) {
  const src = join(originals, "video", name);
  if (!(await download(url, src))) continue;
  const out = join(publicDir, "video", name);
  if (await exists(out)) continue;
  await mkdir(dirname(out), { recursive: true });
  const ffmpeg = spawnSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-i", src, "-an", ...videoArgs[name], "-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out],
    { stdio: "inherit" },
  );
  if (ffmpeg.status !== 0) {
    await copyFile(src, out);
    console.warn(`! ffmpeg unavailable — copied public/video/${name} unoptimised`);
  } else console.log(`✓ public/video/${name}`);
}

for (const [name, url] of Object.entries(docs)) {
  await download(url, join(publicDir, "docs", name));
}

process.exit(failed ? 1 : 0);
