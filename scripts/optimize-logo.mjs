import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const input = path.join(root, "logo.png");
const outDir = path.join(root, "public", "images");

fs.mkdirSync(outDir, { recursive: true });

// Flood-fill remove near-white outer background only (keeping the white inner shield of the emblem!)
async function buildAssets() {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const isBg = (idx) => {
    const off = idx * channels;
    const r = data[off];
    const g = data[off + 1];
    const b = data[off + 2];
    return r >= 240 && g >= 240 && b >= 240;
  };

  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBg(idx)) {
      queue[tail++] = idx;
    }
  };

  // Seed flood-fill from image borders
  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;
    data[idx * channels + 3] = 0; // transparent
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  // Soft anti-alias pass right on the outer edge of removed pixels
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      const off = idx * channels;
      if (data[off + 3] === 0) continue;
      const r = data[off];
      const g = data[off + 1];
      const b = data[off + 2];
      const lum = (r + g + b) / 3;
      if (lum > 220) {
        const neighbors = [
          (y - 1) * width + x,
          (y + 1) * width + x,
          y * width + (x - 1),
          y * width + (x + 1),
        ];
        if (neighbors.some((n) => data[n * channels + 3] === 0)) {
          data[off + 3] = Math.round(((255 - lum) / 35) * 255);
        }
      }
    }
  }

  const trimmed = sharp(data, { raw: { width, height, channels } }).trim();

  await trimmed
    .clone()
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, "ips-logo.png"));

  await trimmed
    .clone()
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 92 })
    .toFile(path.join(outDir, "ips-logo.webp"));

  await trimmed
    .clone()
    .resize(180, 180, { fit: "contain", background: { r: 246, g: 245, b: 241, alpha: 1 } })
    .png()
    .toFile(path.join(root, "src", "app", "apple-icon.png"));

  await trimmed
    .clone()
    .resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(root, "src", "app", "icon.png"));

  console.log("Logo assets generated successfully in public/images and src/app");
}

buildAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
