import sharp from "sharp";

export interface MultiCropHashes {
  full: string;
  center85: string;
  center75: string;
}

// 64-bit difference hash (dHash) over 9x8 grayscale for fast perceptual similarity matching.
export async function computeDHash(imgBuffer: Buffer): Promise<string> {
  const { data } = await sharp(imgBuffer)
    .rotate()
    .resize(9, 8, { fit: "fill" })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let bits = "";
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const left = data[row * 9 + col];
      const right = data[row * 9 + col + 1];
      bits += left > right ? "1" : "0";
    }
  }

  let hex = "";
  for (let i = 0; i < 64; i += 4) {
    hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  }
  return hex;
}

/**
 * Computes multi-crop perceptual hashes (full, 85% center, 75% center) so
 * cropped portraits (5%-15%) and phone screenshots match reliably with low false positives.
 */
export async function computeMultiCropHashes(imgBuffer: Buffer): Promise<MultiCropHashes> {
  const base = sharp(imgBuffer).rotate();
  const meta = await base.metadata();
  const w = meta.width || 0;
  const h = meta.height || 0;

  const full = await computeDHash(imgBuffer);

  let center85 = full;
  let center75 = full;

  if (w >= 64 && h >= 64) {
    const c85L = Math.round(w * 0.075);
    const c85T = Math.round(h * 0.075);
    const c85W = w - c85L * 2;
    const c85H = h - c85T * 2;
    if (c85W >= 32 && c85H >= 32) {
      const buf85 = await sharp(imgBuffer)
        .rotate()
        .extract({ left: c85L, top: c85T, width: c85W, height: c85H })
        .toBuffer();
      center85 = await computeDHash(buf85);
    }

    const c75L = Math.round(w * 0.125);
    const c75T = Math.round(h * 0.125);
    const c75W = w - c75L * 2;
    const c75H = h - c75T * 2;
    if (c75W >= 32 && c75H >= 32) {
      const buf75 = await sharp(imgBuffer)
        .rotate()
        .extract({ left: c75L, top: c75T, width: c75W, height: c75H })
        .toBuffer();
      center75 = await computeDHash(buf75);
    }
  }

  return { full, center85, center75 };
}

export function hammingDistanceHex(a: string, b: string): number {
  if (!a || !b || a.length !== b.length) return 64;
  let dist = 0;
  for (let i = 0; i < a.length; i++) {
    let x = parseInt(a[i], 16) ^ parseInt(b[i], 16);
    while (x > 0) {
      dist += x & 1;
      x >>= 1;
    }
  }
  return dist;
}

export function minMultiCropDistance(
  query: MultiCropHashes,
  stored: { phash?: string | null; phash85?: string | null; phash75?: string | null }
): number {
  const candidates: number[] = [];
  if (stored.phash) {
    candidates.push(hammingDistanceHex(query.full, stored.phash));
  }
  if (stored.phash85) {
    candidates.push(hammingDistanceHex(query.full, stored.phash85));
    candidates.push(hammingDistanceHex(query.center85, stored.phash85));
  }
  if (stored.phash75) {
    candidates.push(hammingDistanceHex(query.full, stored.phash75));
    candidates.push(hammingDistanceHex(query.center75, stored.phash75));
  }
  return candidates.length > 0 ? Math.min(...candidates) : 64;
}

export function phashSimilarityFromDist(dist: number): number {
  return Math.max(0, Math.round(((64 - dist) / 64) * 1000) / 1000);
}
