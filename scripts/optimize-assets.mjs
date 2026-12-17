import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_ROOT = 'C:/Users/HP/.gemini/antigravity-cli/brain/8100f602-e781-48b7-bf11-144e3f6a4dd6/scratch/raw_assets';
const PROJECT_ROOT = 'C:/Users/HP/Documents/Vasista_website';
const PUBLIC_IMG = path.join(PROJECT_ROOT, 'public/images');
const PUBLIC_DL = path.join(PROJECT_ROOT, 'public/downloads');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'src/data/image-manifest.json');

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function buildBrandSvgs() {
  const rawSvgPath = path.join(RAW_ROOT, 'images/brand/vasista-logo.svg');
  const rawSvg = await fs.readFile(rawSvgPath, 'utf8');
  await fs.mkdir(path.join(PUBLIC_IMG, 'brand'), { recursive: true });

  // Light version (white wordmark on dark background) — clean unused Illustrator classes
  await fs.writeFile(path.join(PUBLIC_IMG, 'brand/vasista-logo-light.svg'), rawSvg, 'utf8');

  // Dark version (charcoal #18181B wordmark on white header, keeping white checkmark inside orange circle)
  const checkmarkLine = '<path class="st22" d="M173.3,8.2l-9.5,14.9l-5.6-8.4l2.6-2.1l2.9,4.8L171,5.9C171.3,6.2,172.5,7,173.3,8.2z"/>';
  const darkSvg = rawSvg
    .replace(checkmarkLine, checkmarkLine.replace('class="st22"', 'fill="#FFFFFF"'))
    .replace('.st22{fill:#FFFFFF;}', '.st22{fill:#18181B;}');
  await fs.writeFile(path.join(PUBLIC_IMG, 'brand/vasista-logo-dark.svg'), darkSvg, 'utf8');
}

async function buildOgImage() {
  const ogSvg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#18181B"/>
    <circle cx="116" cy="130" r="34" fill="#F47521"/>
    <path fill="#FFFFFF" d="M138 112l-26 40-15-22 7-6 8 13 20-31c1 1 4 3 6 6z"/>
    <text x="170" y="146" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700">vasista</text>
    <text x="82" y="290" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="700">Transforming the way</text>
    <text x="82" y="362" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="700">dairy management works</text>
    <text x="82" y="445" fill="#D4D4D8" font-family="Segoe UI, Arial, sans-serif" font-size="28">Procurement (Daily P &amp; I)  ·  Plant ERP (Milkosoft)  ·  Sales (Daily Orders)</text>
    <rect x="82" y="510" width="240" height="8" rx="4" fill="#F47521"/>
  </svg>`;
  await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(path.join(PUBLIC_IMG, 'og-vasista.png'));
}

async function main() {
  await fs.mkdir(PUBLIC_IMG, { recursive: true });
  await fs.mkdir(PUBLIC_DL, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  await buildBrandSvgs();
  await buildOgImage();

  const rawImagesDir = path.join(RAW_ROOT, 'images');
  const files = await walk(rawImagesDir);
  const manifest = {};

  for (const file of files) {
    const rel = path.relative(rawImagesDir, file).replace(/\\/g, '/');
    if (rel.endsWith('.svg')) continue;

    const parsed = path.parse(rel);
    const outRel = `${parsed.dir}/${parsed.name}.webp`;
    const outFull = path.join(PUBLIC_IMG, outRel);
    await fs.mkdir(path.dirname(outFull), { recursive: true });

    let maxWidth = 1040;
    let quality = 80;
    if (rel.startsWith('clients/')) {
      maxWidth = 240;
      quality = 82;
    } else if (rel.startsWith('brand/')) {
      maxWidth = 360;
      quality = 85;
    } else if (rel.startsWith('events/')) {
      maxWidth = 800;
      quality = 78;
    } else if (rel.startsWith('blog/')) {
      maxWidth = 800;
      quality = 80;
    }

    const img = sharp(file);
    const meta = await img.metadata();
    const targetWidth = meta.width && meta.width > maxWidth ? maxWidth : meta.width;

    const info = await sharp(file)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(outFull);

    const webPath = `/images/${outRel}`;
    manifest[webPath] = {
      width: info.width,
      height: info.height,
      bytes: info.size,
      originalBytes: (await fs.stat(file)).size,
    };
  }

  // Copy downloadable brochures & documents
  const rawDocsDir = path.join(RAW_ROOT, 'docs');
  const docs = await fs.readdir(rawDocsDir);
  for (const d of docs) {
    await fs.copyFile(path.join(rawDocsDir, d), path.join(PUBLIC_DL, d));
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  const totalOrig = Object.values(manifest).reduce((a, b) => a + b.originalBytes, 0);
  const totalOpt = Object.values(manifest).reduce((a, b) => a + b.bytes, 0);
  console.log(
    `Optimized ${Object.keys(manifest).length} images: ${(totalOrig / 1048576).toFixed(2)} MB -> ${(totalOpt / 1048576).toFixed(2)} MB (-${((1 - totalOpt / totalOrig) * 100).toFixed(1)}%)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
