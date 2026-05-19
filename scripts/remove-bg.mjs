import sharp from "sharp";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const input  = resolve(__dirname, "../public/images/logo-rana.png");
const output = resolve(__dirname, "../public/images/logo-rana-transparent.png");

const THRESHOLD = 80; // píxeles con R,G,B < 80 se vuelven transparentes

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info; // channels = 4 (RGBA)
const buf = Buffer.from(data);

for (let i = 0; i < buf.length; i += 4) {
  const r = buf[i];
  const g = buf[i + 1];
  const b = buf[i + 2];

  // Si el pixel es oscuro (fondo negro/gris) → transparente
  if (r < THRESHOLD && g < THRESHOLD && b < THRESHOLD) {
    buf[i + 3] = 0;
  }
}

await sharp(buf, { raw: { width, height, channels } })
  .png()
  .toFile(output);

console.log(`✓ Logo transparente generado: ${output}`);
