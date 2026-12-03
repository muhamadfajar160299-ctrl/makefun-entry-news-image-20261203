import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Thursday 3 December 2026, summed up in one front-page image.
// The finished image ships in this repository as entry.png; this program
// only checks it is a whole PNG inside the limits and copies it to the
// output folder, together with a small note about what it holds.
const PNG_MAGIC = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const bytes = readFileSync(sourcePath);

if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with the PNG magic bytes");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}

// PNG header layout: 8 magic bytes, then the IHDR chunk whose width sits
// at offset 16 and height at offset 20, both big-endian.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, bytes);

// Read the copy back and prove it is byte for byte the image we checked,
// so a half-written file can never pass as the entry.
const written = readFileSync(outPath);
if (!written.equals(bytes)) {
  throw new Error("the copied entry.png does not match the checked image");
}

const note = {
  competition: "news-image-20261203",
  title: "Thursday 3 December 2026 in one image",
  day: "2026-12-03",
  file: "entry.png",
  width,
  height,
  bytes: bytes.length,
  sha256: createHash("sha256").update(bytes).digest("hex"),
};
writeFileSync(join(outDir, "dossier.json"), JSON.stringify(note, null, 2) + "\n");
