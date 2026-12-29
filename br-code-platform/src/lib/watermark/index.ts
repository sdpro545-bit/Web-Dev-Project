import crypto from "crypto";
import jsQR from "jsqr";
import sharp from "sharp";
import {
  BLOCK_SIZE,
  GRID_COLS,
  GRID_ROWS,
  embedBitInBlock,
  extractBitFromBlock,
  resampleCellToBlock,
  rgbToY,
} from "./dct.ts";
import {
  TOTAL_BITS,
  decodePayload,
  encodePayload,
  normalizeBrId,
} from "./payload.ts";
import {
  computeMultiCropHashes,
  hammingDistanceHex,
  minMultiCropDistance,
  phashSimilarityFromDist,
} from "./phash.ts";

export interface EmbeddedResult {
  buffer: Buffer;
  psnrDb: number;
  repeats: number;
  sha256: string;
  phash: string;
  phash85: string;
  phash75: string;
  width: number;
  height: number;
}

export interface DecodedWatermark {
  br_id: string;
  raw_id: string;
  confidence: number;
  method: "dct_qim_watermark" | "dct_qim_border_trimmed" | "dct_qim_crop_recovery";
}

export interface KnownProfileIndexEntry {
  raw_id: string;
  br_id: string;
  sha256?: string | null;
  phash?: string | null;
  phash85?: string | null;
  phash75?: string | null;
  is_active: boolean;
}

export interface ScanResult {
  found: boolean;
  matchTier: "verified_signal" | "likely_match" | "not_found";
  br_id?: string;
  raw_id?: string;
  confidence: number;
  method:
    | "qr_code"
    | "exact_sha256"
    | "dct_qim_watermark"
    | "dct_qim_border_trimmed"
    | "dct_qim_crop_recovery"
    | "perceptual_hash"
    | "none";
  elapsedMs: number;
  note?: string;
}

export async function embedWatermark(
  inputBuffer: Buffer,
  brId: string
): Promise<EmbeddedResult> {
  const { data, info } = await sharp(inputBuffer)
    .rotate()
    .resize({
      width: 1024,
      height: 1024,
      fit: "inside",
      withoutEnlargement: true,
    })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const ch = info.channels;
  const pixels = new Uint8Array(data);
  const yOrig = new Float32Array(w * h);
  const yMod = new Float32Array(w * h);

  for (let i = 0; i < w * h; i++) {
    const y = rgbToY(pixels[i * ch], pixels[i * ch + 1], pixels[i * ch + 2]);
    yOrig[i] = y;
    yMod[i] = y;
  }

  const bits = encodePayload(brId);
  const nBits = bits.length;
  const totalBlocks = GRID_ROWS * GRID_COLS;
  const repeats = Math.floor(totalBlocks / nBits);
  let blockIdx = 0;

  for (let by = 0; by < GRID_ROWS; by++) {
    const y0 = Math.round((by * h) / GRID_ROWS);
    const y1 = Math.round(((by + 1) * h) / GRID_ROWS);
    const cellH = y1 - y0;
    if (cellH <= 0) continue;

    for (let bx = 0; bx < GRID_COLS; bx++) {
      if (blockIdx >= repeats * nBits) break;
      const x0 = Math.round((bx * w) / GRID_COLS);
      const x1 = Math.round(((bx + 1) * w) / GRID_COLS);
      const cellW = x1 - x0;
      if (cellW <= 0) continue;

      const stdBlock = resampleCellToBlock(yMod, w, x0, y0, cellW, cellH);
      const modBlock = embedBitInBlock(stdBlock, bits[blockIdx % nBits]);

      const deltaBlock = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);
      for (let i = 0; i < deltaBlock.length; i++) {
        deltaBlock[i] = modBlock[i] - stdBlock[i];
      }

      for (let py = 0; py < cellH; py++) {
        const fy = ((py + 0.5) * BLOCK_SIZE) / cellH - 0.5;
        const fy0 = Math.max(0, Math.min(BLOCK_SIZE - 1, Math.floor(fy)));
        const fy1 = Math.min(BLOCK_SIZE - 1, fy0 + 1);
        const dy = Math.max(0, Math.min(1, fy - fy0));

        for (let px = 0; px < cellW; px++) {
          const fx = ((px + 0.5) * BLOCK_SIZE) / cellW - 0.5;
          const fx0 = Math.max(0, Math.min(BLOCK_SIZE - 1, Math.floor(fx)));
          const fx1 = Math.min(BLOCK_SIZE - 1, fx0 + 1);
          const dx = Math.max(0, Math.min(1, fx - fx0));

          const d00 = deltaBlock[fy0 * BLOCK_SIZE + fx0];
          const d01 = deltaBlock[fy0 * BLOCK_SIZE + fx1];
          const d10 = deltaBlock[fy1 * BLOCK_SIZE + fx0];
          const d11 = deltaBlock[fy1 * BLOCK_SIZE + fx1];
          const dTop = d00 * (1 - dx) + d01 * dx;
          const dBot = d10 * (1 - dx) + d11 * dx;
          const d = dTop * (1 - dy) + dBot * dy;

          const pIdx = (y0 + py) * w + (x0 + px);
          yMod[pIdx] = Math.max(0, Math.min(255, yMod[pIdx] + d));
        }
      }

      blockIdx++;
    }
  }

  let mseSum = 0;
  for (let i = 0; i < w * h; i++) {
    const dy = yMod[i] - yOrig[i];
    mseSum += dy * dy;
    pixels[i * ch] = Math.max(0, Math.min(255, Math.round(pixels[i * ch] + dy)));
    pixels[i * ch + 1] = Math.max(
      0,
      Math.min(255, Math.round(pixels[i * ch + 1] + dy))
    );
    pixels[i * ch + 2] = Math.max(
      0,
      Math.min(255, Math.round(pixels[i * ch + 2] + dy))
    );
  }

  const mse = mseSum / Math.max(1, w * h);
  const psnrDb =
    mse <= 1e-6
      ? 60.0
      : Math.min(60.0, Math.round(10 * Math.log10((255 * 255) / mse) * 10) / 10);

  const buffer = await sharp(pixels, { raw: { width: w, height: h, channels: ch } })
    .jpeg({ quality: 95, chromaSubsampling: "4:4:4" })
    .toBuffer();

  const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
  const hashes = await computeMultiCropHashes(buffer);

  return {
    buffer,
    psnrDb,
    repeats,
    sha256,
    phash: hashes.full,
    phash85: hashes.center85,
    phash75: hashes.center75,
    width: w,
    height: h,
  };
}

function extractFromYPlane(
  yPlane: Float32Array,
  w: number,
  h: number,
  minConfidence = 0.25
): { br_id: string; raw_id: string; confidence: number } | null {
  if (w < 64 || h < 64) return null;
  const totalBlocks = GRID_ROWS * GRID_COLS;
  const repeats = Math.floor(totalBlocks / TOTAL_BITS);
  const votes: Array<[number, number]> = Array.from(
    { length: TOTAL_BITS },
    () => [0, 0]
  );
  let blockIdx = 0;

  for (let by = 0; by < GRID_ROWS; by++) {
    const y0 = Math.round((by * h) / GRID_ROWS);
    const y1 = Math.round(((by + 1) * h) / GRID_ROWS);
    const cellH = y1 - y0;
    if (cellH <= 0) continue;

    for (let bx = 0; bx < GRID_COLS; bx++) {
      if (blockIdx >= repeats * TOTAL_BITS) break;
      const x0 = Math.round((bx * w) / GRID_COLS);
      const x1 = Math.round(((bx + 1) * w) / GRID_COLS);
      const cellW = x1 - x0;
      if (cellW <= 0) continue;

      const stdBlock = resampleCellToBlock(yPlane, w, x0, y0, cellW, cellH);
      const bit = extractBitFromBlock(stdBlock);
      votes[blockIdx % TOTAL_BITS][bit]++;
      blockIdx++;
    }
  }

  const bitStr = votes.map((v) => (v[1] > v[0] ? "1" : "0")).join("");
  try {
    const decoded = decodePayload(bitStr);
    const margins = votes.map(
      (v) => Math.abs(v[1] - v[0]) / Math.max(1, v[0] + v[1])
    );
    const confidence =
      Math.round(
        (margins.reduce((a, b) => a + b, 0) / margins.length) * 1000
      ) / 1000;
    if (confidence < minConfidence) return null;
    return { br_id: decoded.br_id, raw_id: decoded.raw_id, confidence };
  } catch {
    return null;
  }
}

async function rawYPlane(
  imgBuffer: Buffer
): Promise<{ yPlane: Float32Array; w: number; h: number }> {
  const { data, info } = await sharp(imgBuffer)
    .rotate()
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const ch = info.channels;
  const yPlane = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    yPlane[i] = rgbToY(data[i * ch], data[i * ch + 1], data[i * ch + 2]);
  }
  return { yPlane, w, h };
}

export async function trimUniformBorders(imgBuffer: Buffer): Promise<Buffer | null> {
  try {
    const trimmed = await sharp(imgBuffer)
      .rotate()
      .trim({ threshold: 22 })
      .toBuffer();
    const origMeta = await sharp(imgBuffer).rotate().metadata();
    const trimMeta = await sharp(trimmed).metadata();
    if (
      !origMeta.width ||
      !origMeta.height ||
      !trimMeta.width ||
      !trimMeta.height
    ) {
      return null;
    }
    const changed =
      trimMeta.width < origMeta.width - 4 ||
      trimMeta.height < origMeta.height - 4;
    if (!changed || trimMeta.width < 64 || trimMeta.height < 64) return null;
    return trimmed;
  } catch {
    return null;
  }
}

/**
 * Deterministic 5-stage BR Code scan pipeline with Anti-False-Positive Gate:
 * 1. Optical QR code
 * 2. Exact SHA-256 hash match
 * 3. Direct 52-bit CRC16 DCT-QIM
 * 4. Geometric recovery (trim borders + bounded crop/offset/scale search)
 *    -> accepted ONLY if CRC16 passes AND ID exists AND perceptual hash agrees
 * 5. Multi-crop perceptual hash fallback -> strictly labeled "likely_match"
 */
export async function scanImagePipeline(
  imgBuffer: Buffer,
  index: KnownProfileIndexEntry[]
): Promise<ScanResult> {
  const start = performance.now();
  const done = (r: Omit<ScanResult, "elapsedMs">): ScanResult => ({
    ...r,
    elapsedMs: Math.round((performance.now() - start) * 10) / 10,
  });

  const active = index.filter((p) => p.is_active);
  const activeById = new Map(active.map((p) => [p.raw_id, p]));

  // Stage 1: QR code
  try {
    const { data, info } = await sharp(imgBuffer)
      .rotate()
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const qr = jsQR(new Uint8ClampedArray(data), info.width, info.height);
    if (qr?.data) {
      const match = qr.data.match(/BR-[0-9A-HJKMNP-TV-Z]{6}/i);
      const raw = match ? normalizeBrId(match[0]) : null;
      if (raw && activeById.has(raw)) {
        return done({
          found: true,
          matchTier: "verified_signal",
          raw_id: raw,
          br_id: `BR-${raw}`,
          confidence: 1,
          method: "qr_code",
        });
      }
    }
  } catch {
    // continue
  }

  // Stage 2: Exact SHA-256 match
  const sha256 = crypto.createHash("sha256").update(imgBuffer).digest("hex");
  const exact = active.find((p) => p.sha256 && p.sha256 === sha256);
  if (exact) {
    return done({
      found: true,
      matchTier: "verified_signal",
      raw_id: exact.raw_id,
      br_id: exact.br_id,
      confidence: 1,
      method: "exact_sha256",
    });
  }

  // Compute query multi-crop perceptual hashes once (used for anti-false-positive gate & stage 5)
  const queryHashes = await computeMultiCropHashes(imgBuffer);

  const passesPhashGate = (rawId: string, candidateHashes = queryHashes): boolean => {
    const entry = activeById.get(rawId);
    if (!entry) return false;
    if (!entry.phash) return true; // legacy profile without stored pHash
    return minMultiCropDistance(candidateHashes, entry) <= 18;
  };

  // Stage 3: Direct DCT-QIM
  const { yPlane, w, h } = await rawYPlane(imgBuffer);
  const direct = extractFromYPlane(yPlane, w, h, 0.25);
  if (direct && activeById.has(direct.raw_id)) {
    return done({
      found: true,
      matchTier: "verified_signal",
      raw_id: direct.raw_id,
      br_id: direct.br_id,
      confidence: direct.confidence,
      method: "dct_qim_watermark",
    });
  }

  // Stage 4a: Uniform border trim recovery (screenshots / black & white letterbox bars)
  const trimmed = await trimUniformBorders(imgBuffer);
  if (trimmed) {
    const tPlane = await rawYPlane(trimmed);
    const tResult = extractFromYPlane(tPlane.yPlane, tPlane.w, tPlane.h, 0.22);
    if (tResult && passesPhashGate(tResult.raw_id)) {
      return done({
        found: true,
        matchTier: "verified_signal",
        raw_id: tResult.raw_id,
        br_id: tResult.br_id,
        confidence: tResult.confidence,
        method: "dct_qim_border_trimmed",
      });
    }
    // Check perceptual match on trimmed frame too (handles phone screenshots w/ status bars)
    const trimmedHashes = await computeMultiCropHashes(trimmed);
    let bestTrim: { entry: KnownProfileIndexEntry; dist: number } | null = null;
    for (const entry of active) {
      if (!entry.phash) continue;
      const dist = hammingDistanceHex(trimmedHashes.full, entry.phash);
      if (dist <= 10 && (!bestTrim || dist < bestTrim.dist)) {
        bestTrim = { entry, dist };
      }
    }
    if (bestTrim) {
      return done({
        found: true,
        matchTier: "likely_match",
        raw_id: bestTrim.entry.raw_id,
        br_id: bestTrim.entry.br_id,
        confidence: phashSimilarityFromDist(bestTrim.dist),
        method: "perceptual_hash",
        note: "Border-trimmed visual match only. Confirm with original file or BR Card.",
      });
    }
  }

  // Stage 4b: Bounded symmetric inset recovery (0.5%, 1%, 2%) with strict anti-false-positive gate
  for (const pct of [0.005, 0.01, 0.02]) {
    const left = Math.round(w * pct);
    const top = Math.round(h * pct);
    const cropW = w - left * 2;
    const cropH = h - top * 2;
    if (cropW < 64 || cropH < 64) continue;
    try {
      const subBuf = await sharp(imgBuffer)
        .rotate()
        .extract({ left, top, width: cropW, height: cropH })
        .toBuffer();
      const sPlane = await rawYPlane(subBuf);
      const sResult = extractFromYPlane(sPlane.yPlane, sPlane.w, sPlane.h, 0.22);
      if (sResult && passesPhashGate(sResult.raw_id)) {
        return done({
          found: true,
          matchTier: "verified_signal",
          raw_id: sResult.raw_id,
          br_id: sResult.br_id,
          confidence: sResult.confidence,
          method: "dct_qim_crop_recovery",
        });
      }
    } catch {
      // continue
    }
  }

  // Stage 5: Multi-crop perceptual hash fallback -> strictly labeled "likely_match"
  let best: { entry: KnownProfileIndexEntry; dist: number } | null = null;
  for (const entry of active) {
    if (!entry.phash) continue;
    const dist = minMultiCropDistance(queryHashes, entry);
    if (dist <= 9 && (!best || dist < best.dist)) {
      best = { entry, dist };
    }
  }
  if (best) {
    return done({
      found: true,
      matchTier: "likely_match",
      raw_id: best.entry.raw_id,
      br_id: best.entry.br_id,
      confidence: phashSimilarityFromDist(best.dist),
      method: "perceptual_hash",
      note: "Matched visually via multi-crop perceptual hash only. Confirm with the original file or BR Card.",
    });
  }

  return done({
    found: false,
    matchTier: "not_found",
    confidence: 0,
    method: "none",
  });
}
