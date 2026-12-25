import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const icons = resolve(root, "public/icons");
await mkdir(icons, { recursive: true });
const source = await readFile(
  resolve(root, "public/logo/VGA_CLASS.svg"),
  "utf8",
);
// Render the visible artwork: the original gold bevel/shadows are embedded in the SVG.
// Its hidden editable vector paths are flat and do not reproduce that finish.
const monogram = await sharp(Buffer.from(source))
  .extract({ left: 30, top: 210, width: 1210, height: 680 })
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
  .toBuffer();
const tokens = await readFile(resolve(root, "src/styles/tokens.css"), "utf8");
const background = tokens.match(/--color-brand:\s*(#[a-fA-F0-9]{6})/)?.[1];
if (!background) throw new Error("Brand color token not found.");

// Keep the complete source SVG, including CLASS lettering and editable layers.
// Add the brand background behind its visible original artwork without resampling it.
const viewBox = source
  .match(/\bviewBox="([^"]+)"/)?.[1]
  .trim()
  .split(/[\s,]+/)
  .map(Number);
if (!viewBox || viewBox.length !== 4 || !viewBox.every(Number.isFinite))
  throw new Error("Source logo viewBox not found.");
const backgroundLayer = `<rect id="vga-brand-background" x="${viewBox[0]}" y="${viewBox[1]}" width="${viewBox[2]}" height="${viewBox[3]}" fill="${background}"/>`;
if (!source.includes('<g id="exact-original-appearance"'))
  throw new Error("Visible original logo layer not found.");
const fullLogoMaroon = source
  .replace(
    /<title>[\s\S]*?<\/title>/,
    "<title>VGA CLASS — latar merah marun</title>",
  )
  .replace(
    '<g id="exact-original-appearance"',
    `${backgroundLayer}\n<g id="exact-original-appearance"`,
  );
await writeFile(
  resolve(root, "public/logo/VGA_CLASS_MAROON.svg"),
  fullLogoMaroon,
);

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 1280"><title>VGA Class</title><desc>Monogram emas dengan bevel dan bayangan dari logo resmi VGA Class.</desc><rect width="1280" height="1280" rx="230" fill="${background}"/><image x="54" y="290" width="1172" height="700" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${monogram.toString("base64")}"/></svg>\n`;
await writeFile(resolve(icons, "favicon.svg"), favicon);

const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map(async (size) => {
    const png = await sharp(Buffer.from(favicon))
      .resize(size, size)
      .png()
      .toBuffer();
    await writeFile(resolve(icons, `favicon-${size}x${size}.png`), png);
    return png;
  }),
);
await sharp(Buffer.from(favicon))
  .resize(180, 180)
  .png()
  .toFile(resolve(icons, "apple-touch-icon.png"));

// ICO directory with standard PNG-compressed 16/32/48 px entries, no new dependency.
const header = Buffer.alloc(6 + pngs.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
for (let i = 0; i < pngs.length; i++) {
  const entry = 6 + i * 16;
  header[entry] = sizes[i];
  header[entry + 1] = sizes[i];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(pngs[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += pngs[i].length;
}
await writeFile(
  resolve(icons, "favicon.ico"),
  Buffer.concat([header, ...pngs]),
);

// Social exports use the original-size artwork rather than enlarging the small favicon PNG.
const fullLogo = await sharp(Buffer.from(source))
  .extract({ left: 24, top: 192, width: 1208, height: 1000 })
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
  .toBuffer();

async function profilePng(artwork, size, widthFraction, filename) {
  const { data, info } = await sharp(artwork)
    .resize({
      width: Math.round(size * widthFraction),
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer({ resolveWithObject: true });
  // The centered artwork's entire bounding box fits inside a circular avatar crop.
  await sharp({
    create: { width: size, height: size, channels: 4, background },
  })
    .composite([
      {
        input: data,
        left: Math.floor((size - info.width) / 2),
        top: Math.floor((size - info.height) / 2),
      },
    ])
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
    .toFile(resolve(root, `public/logo/${filename}`));
}

await Promise.all([
  profilePng(fullLogo, 2048, 0.7, "vga-class-profile-2048.png"),
  profilePng(fullLogo, 1080, 0.7, "vga-class-profile-1080.png"),
  profilePng(monogram, 2048, 0.84, "vga-monogram-profile-2048.png"),
  sharp(fullLogo)
    .resize({ width: 2048, kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
    .toFile(resolve(root, "public/logo/vga-class-transparent-2048.png")),
]);

// Crop only the transparent outer margin; preserve the supplied gold finish and lettering.
const original = sharp(resolve(root, "public/logo/VGA Class.png"))
  .extract({ left: 24, top: 192, width: 1208, height: 1000 })
  .resize({ width: 320 });
await Promise.all([
  original
    .clone()
    .png({ compressionLevel: 9 })
    .toFile(resolve(root, "public/logo/vga-class-web.png")),
  original
    .clone()
    .webp({ quality: 92 })
    .toFile(resolve(root, "public/logo/vga-class-web.webp")),
]);
console.log(
  "VGA logo web variants, full-resolution SVG favicon, PNG/ICO/apple-touch icons and HD social PNGs created from the supplied assets.",
);
