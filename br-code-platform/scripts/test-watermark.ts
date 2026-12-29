import fs from "fs";
import path from "path";
import sharp from "sharp";
import { embedWatermark, scanImagePipeline, type KnownProfileIndexEntry } from "../src/lib/watermark/index.ts";

async function run() {
  const portraitBuf = fs.readFileSync(path.resolve(process.cwd(), "public/samples/sample_portrait.png"));
  const unmarkedTech = fs.readFileSync(path.resolve(process.cwd(), "public/samples/sample_tech.png"));
  const unmarkedAudit = fs.readFileSync(path.resolve(process.cwd(), "public/samples/sample_audit.png"));

  const embedded = await embedWatermark(portraitBuf, "A91X72");
  console.log(
    `Embedded BR-A91X72: ${embedded.width}x${embedded.height}, PSNR=${embedded.psnrDb} dB, repeats=${embedded.repeats}, dHash=${embedded.phash}`
  );

  const index: KnownProfileIndexEntry[] = [
    {
      raw_id: "A91X72",
      br_id: "BR-A91X72",
      sha256: embedded.sha256,
      phash: embedded.phash,
      phash85: embedded.phash85,
      phash75: embedded.phash75,
      is_active: true,
    },
  ];

  const meta = await sharp(embedded.buffer).metadata();
  const w = meta.width!;
  const h = meta.height!;

  const cases: Array<{ name: string; expectFound: boolean; make: () => Promise<Buffer> }> = [
    {
      name: "1. Original watermarked image",
      expectFound: true,
      make: async () => embedded.buffer,
    },
    {
      name: "2. JPEG quality 60 re-encode",
      expectFound: true,
      make: async () => sharp(embedded.buffer).jpeg({ quality: 60 }).toBuffer(),
    },
    {
      name: "3. 50% downscale resize",
      expectFound: true,
      make: async () =>
        sharp(embedded.buffer)
          .resize(Math.round(w * 0.5), Math.round(h * 0.5))
          .jpeg({ quality: 85 })
          .toBuffer(),
    },
    {
      name: "4. WhatsApp-simulated compression + resize",
      expectFound: true,
      make: async () =>
        sharp(embedded.buffer)
          .resize({ width: 960, height: 960, fit: "inside" })
          .jpeg({ quality: 72 })
          .toBuffer(),
    },
    {
      name: "5. Phone screenshot (status + nav bars)",
      expectFound: true,
      make: async () =>
        sharp(embedded.buffer)
          .extend({
            top: 90,
            bottom: 110,
            left: 0,
            right: 0,
            background: { r: 10, g: 12, b: 16, alpha: 1 },
          })
          .jpeg({ quality: 82 })
          .toBuffer(),
    },
    {
      name: "6. 5% edge crop",
      expectFound: true,
      make: async () => {
        const dx = Math.round(w * 0.025);
        const dy = Math.round(h * 0.025);
        return sharp(embedded.buffer)
          .extract({ left: dx, top: dy, width: w - dx * 2, height: h - dy * 2 })
          .jpeg({ quality: 85 })
          .toBuffer();
      },
    },
    {
      name: "7. 15% edge crop",
      expectFound: true,
      make: async () => {
        const dx = Math.round(w * 0.075);
        const dy = Math.round(h * 0.075);
        return sharp(embedded.buffer)
          .extract({ left: dx, top: dy, width: w - dx * 2, height: h - dy * 2 })
          .jpeg({ quality: 85 })
          .toBuffer();
      },
    },
    {
      name: "8. Added white letterbox borders",
      expectFound: true,
      make: async () =>
        sharp(embedded.buffer)
          .extend({
            top: 70,
            bottom: 70,
            left: 60,
            right: 60,
            background: { r: 255, g: 255, b: 255, alpha: 1 },
          })
          .jpeg({ quality: 88 })
          .toBuffer(),
    },
    {
      name: "9. Photo of screen (brightness + blur)",
      expectFound: true,
      make: async () =>
        sharp(embedded.buffer)
          .modulate({ brightness: 1.08, saturation: 0.88 })
          .blur(0.9)
          .jpeg({ quality: 70 })
          .toBuffer(),
    },
    {
      name: "10a. Unmarked control photo (tech)",
      expectFound: false,
      make: async () => unmarkedTech,
    },
    {
      name: "10b. Unmarked control photo (audit)",
      expectFound: false,
      make: async () => unmarkedAudit,
    },
  ];

  console.log("\n=== BR CODE 10-CASE WATERMARK TEST MATRIX ===");
  let passed = 0;
  for (const tc of cases) {
    const buf = await tc.make();
    const res = await scanImagePipeline(buf, index);
    const ok = tc.expectFound ? res.found && res.raw_id === "A91X72" : !res.found;
    if (ok) passed++;
    console.log(
      `${ok ? "PASS" : "FAIL"} | ${tc.name.padEnd(42)} | tier=${res.matchTier.padEnd(15)} | method=${res.method.padEnd(23)} | conf=${res.confidence.toFixed(3)} | ${res.elapsedMs}ms`
    );
  }
  console.log(`\nResult: ${passed}/${cases.length} passed.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
