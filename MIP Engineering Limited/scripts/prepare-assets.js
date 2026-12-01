const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const brainDir = 'C:/Users/user/.gemini/antigravity/brain/5aa6c4e8-8f1d-423e-a285-e74aefdfeb63';
const projectRoot = path.resolve(__dirname, '..');
const imagesDir = path.join(projectRoot, 'public', 'images');
const brandDir = path.join(projectRoot, 'public', 'brand');

const imageSpecs = [
  { name: 'hero_bg.webp', src: path.join(brainDir, 'hero_bg_1796075068378.jpg'), w: 1920, h: 1080, warm: false },
  { name: 'about_photo.webp', src: path.join(brainDir, 'about_photo_1796075104599.jpg'), w: 1200, h: 1200, warm: false },
  { name: 'service_drilling.webp', src: path.join(brainDir, 'service_drilling_1796075176265.jpg'), w: 1600, h: 1000, warm: false },
  { name: 'service_wireline.webp', src: path.join(brainDir, 'service_wireline_1796075215341.jpg'), w: 1600, h: 1000, warm: false },
  { name: 'service_well_construction.webp', src: path.join(brainDir, 'service_well_construction_1796075141297.jpg'), w: 1600, h: 1000, warm: false },
  { name: 'service_slickline.webp', src: path.join(brainDir, 'service_slickline_1796075177788.jpg'), w: 1600, h: 1000, warm: false },
  { name: 'service_gyro.webp', src: path.join(brainDir, 'service_gyro_1796075215115.jpg'), w: 1600, h: 1000, warm: false },
  // Warm cream/graphite/red graded slots for remaining pages & gallery
  { name: 'safety_band.webp', src: path.join(brainDir, 'qhse_toolbox_talk_1795030611589.jpg'), w: 1800, h: 900, warm: true },
  { name: 'service_coiled_tubing.webp', src: path.join(brainDir, 'about_tank_1795178487082.jpg'), w: 1600, h: 1000, warm: true },
  { name: 'service_pumping.webp', src: path.join(brainDir, 'project_5_1795606557152.jpg'), w: 1600, h: 1000, warm: true },
  { name: 'service_engineering.webp', src: path.join(brainDir, 'hero_desktop_1795178291075.jpg'), w: 1600, h: 1000, warm: true },
  { name: 'careers_hero.webp', src: path.join(brainDir, 'industry_infra_1795606485198.jpg'), w: 1800, h: 900, warm: true },
  { name: 'operations_1.webp', src: path.join(brainDir, 'service_drilling_1796075176265.jpg'), w: 1200, h: 800, warm: false },
  { name: 'operations_2.webp', src: path.join(brainDir, 'service_well_construction_1796075141297.jpg'), w: 1200, h: 800, warm: false },
  { name: 'operations_3.webp', src: path.join(brainDir, 'service_wireline_1796075215341.jpg'), w: 1200, h: 800, warm: false },
  { name: 'operations_4.webp', src: path.join(brainDir, 'service_slickline_1796075177788.jpg'), w: 1200, h: 800, warm: false },
  { name: 'operations_5.webp', src: path.join(brainDir, 'service_gyro_1796075215115.jpg'), w: 1200, h: 800, warm: false },
  { name: 'operations_6.webp', src: path.join(brainDir, 'project_6_1795606566722.jpg'), w: 1200, h: 800, warm: true },
];

async function run() {
  fs.mkdirSync(imagesDir, { recursive: true });
  fs.mkdirSync(brandDir, { recursive: true });

  for (const spec of imageSpecs) {
    if (!fs.existsSync(spec.src)) {
      console.warn('Missing source:', spec.src);
      continue;
    }

    let pipeline = sharp(spec.src).resize(spec.w, spec.h, { fit: 'cover', position: 'center' });

    if (spec.warm) {
      const warmSvg = `<svg width="${spec.w}" height="${spec.h}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FBF3E6" stop-opacity="0.28"/>
            <stop offset="65%" stop-color="#1C1B1D" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#E5232A" stop-opacity="0.10"/>
          </linearGradient>
        </defs>
        <rect width="${spec.w}" height="${spec.h}" fill="url(#g)"/>
      </svg>`;
      pipeline = pipeline
        .modulate({ saturation: 0.72, brightness: 1.02 })
        .composite([{ input: Buffer.from(warmSvg), blend: 'soft-light' }]);
    }

    let quality = 82;
    let buf = await pipeline.webp({ quality, effort: 5 }).toBuffer();
    while (buf.length > 280 * 1024 && quality > 45) {
      quality -= 6;
      buf = await pipeline.webp({ quality, effort: 5 }).toBuffer();
    }
    fs.writeFileSync(path.join(imagesDir, spec.name), buf);
    console.log(`Processed ${spec.name} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  // Generate PNG favicons from MIP_logo.svg
  const svgPath = path.join(brandDir, 'mip_logo.svg');
  const sizes = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'android-chrome-192x192.png', size: 192 },
    { name: 'android-chrome-512x512.png', size: 512 },
  ];

  for (const s of sizes) {
    const pad = Math.round(s.size * 0.14);
    const inner = s.size - pad * 2;
    const iconBuf = await sharp(svgPath).resize(inner, inner, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).toBuffer();
    await sharp({
      create: { width: s.size, height: s.size, channels: 4, background: { r: 246, g: 244, b: 241, alpha: 1 } },
    })
      .composite([{ input: iconBuf, left: pad, top: pad }])
      .png()
      .toFile(path.join(brandDir, s.name));
  }
  console.log('Generated brand favicons.');

  // Generate OG share image (1200x630, cream bg, centered MIP logo + soft red arc)
  const ogLogo = await sharp(svgPath).resize(280, 360, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const ogBgSvg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#FBF3E6"/>
    <path d="M -50 560 Q 600 320 1250 560" fill="none" stroke="#E5232A" stroke-width="4" stroke-opacity="0.28"/>
    <path d="M -50 590 Q 600 350 1250 590" fill="none" stroke="#555356" stroke-width="1.5" stroke-opacity="0.16"/>
  </svg>`;
  await sharp(Buffer.from(ogBgSvg))
    .composite([{ input: ogLogo, left: 460, top: 135 }])
    .png()
    .toFile(path.join(imagesDir, 'og_image.png'));
  console.log('Generated og_image.png.');

  // Generate contact_backdrop.svg (topographic contour lines + red pin glow)
  const topoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 900" width="1800" height="900">
  <rect width="1800" height="900" fill="#F6F4F1"/>
  <g fill="none" stroke="#555356" stroke-opacity="0.14" stroke-width="1.5">
    <path d="M0 180 Q 420 90 900 220 T 1800 160"/>
    <path d="M0 260 Q 450 170 920 300 T 1800 240"/>
    <path d="M0 350 Q 480 260 950 390 T 1800 330"/>
    <path d="M0 450 Q 500 360 980 490 T 1800 440"/>
    <path d="M0 560 Q 520 470 1000 600 T 1800 540"/>
    <path d="M0 680 Q 540 590 1020 720 T 1800 660"/>
  </g>
  <circle cx="900" cy="450" r="80" fill="#E5232A" fill-opacity="0.08"/>
  <circle cx="900" cy="450" r="24" fill="#E5232A" fill-opacity="0.18"/>
  <circle cx="900" cy="450" r="8" fill="#E5232A"/>
</svg>`;
  fs.writeFileSync(path.join(imagesDir, 'contact_backdrop.svg'), topoSvg, 'utf8');
  console.log('Generated contact_backdrop.svg.');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
