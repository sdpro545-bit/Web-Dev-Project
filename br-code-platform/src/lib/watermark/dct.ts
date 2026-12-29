// Exact 16x16 orthonormal Type-II DCT-QIM engine (backwards-compatible with v1 server.ts)
export const GRID_ROWS = 32;
export const GRID_COLS = 32;
export const BLOCK_SIZE = 16;
export const COEF_A_R = 3;
export const COEF_A_C = 2;
export const COEF_B_R = 2;
export const COEF_B_C = 3;
export const QUANT_STEP = 38.0;

const DCT_MAT: number[][] = Array.from({ length: BLOCK_SIZE }, (_, k) =>
  Array.from({ length: BLOCK_SIZE }, (_, n) => {
    const scale = k === 0 ? Math.sqrt(1 / BLOCK_SIZE) : Math.sqrt(2 / BLOCK_SIZE);
    return scale * Math.cos((Math.PI * (2 * n + 1) * k) / (2 * BLOCK_SIZE));
  })
);

export function rgbToY(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function dct2D(block: Float32Array): Float32Array {
  const tmp = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);
  const out = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);

  for (let r = 0; r < BLOCK_SIZE; r++) {
    const rowOff = r * BLOCK_SIZE;
    for (let c = 0; c < BLOCK_SIZE; c++) {
      let sum = 0;
      const matRow = DCT_MAT[c];
      for (let k = 0; k < BLOCK_SIZE; k++) {
        sum += block[rowOff + k] * matRow[k];
      }
      tmp[rowOff + c] = sum;
    }
  }
  for (let r = 0; r < BLOCK_SIZE; r++) {
    const matRow = DCT_MAT[r];
    const rowOff = r * BLOCK_SIZE;
    for (let c = 0; c < BLOCK_SIZE; c++) {
      let sum = 0;
      for (let k = 0; k < BLOCK_SIZE; k++) {
        sum += matRow[k] * tmp[k * BLOCK_SIZE + c];
      }
      out[rowOff + c] = sum;
    }
  }
  return out;
}

export function idct2D(coeff: Float32Array): Float32Array {
  const tmp = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);
  const out = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);

  for (let r = 0; r < BLOCK_SIZE; r++) {
    const rowOff = r * BLOCK_SIZE;
    for (let c = 0; c < BLOCK_SIZE; c++) {
      let sum = 0;
      for (let k = 0; k < BLOCK_SIZE; k++) {
        sum += coeff[rowOff + k] * DCT_MAT[k][c];
      }
      tmp[rowOff + c] = sum;
    }
  }
  for (let r = 0; r < BLOCK_SIZE; r++) {
    const rowOff = r * BLOCK_SIZE;
    for (let c = 0; c < BLOCK_SIZE; c++) {
      let sum = 0;
      for (let k = 0; k < BLOCK_SIZE; k++) {
        sum += DCT_MAT[k][r] * tmp[k * BLOCK_SIZE + c];
      }
      out[rowOff + c] = sum;
    }
  }
  return out;
}

export function resampleCellToBlock(
  yPlane: Float32Array,
  imgW: number,
  x0: number,
  y0: number,
  cellW: number,
  cellH: number
): Float32Array {
  const block = new Float32Array(BLOCK_SIZE * BLOCK_SIZE);
  for (let br = 0; br < BLOCK_SIZE; br++) {
    const sy0 = y0 + (br * cellH) / BLOCK_SIZE;
    const sy1 = y0 + ((br + 1) * cellH) / BLOCK_SIZE;
    const ry0 = Math.floor(sy0);
    const ry1 = Math.max(ry0 + 1, Math.ceil(sy1));
    for (let bc = 0; bc < BLOCK_SIZE; bc++) {
      const sx0 = x0 + (bc * cellW) / BLOCK_SIZE;
      const sx1 = x0 + ((bc + 1) * cellW) / BLOCK_SIZE;
      const rx0 = Math.floor(sx0);
      const rx1 = Math.max(rx0 + 1, Math.ceil(sx1));
      let sum = 0;
      let wt = 0;
      for (let py = ry0; py < ry1; py++) {
        const wy = Math.max(0, Math.min(py + 1, sy1) - Math.max(py, sy0));
        if (wy <= 0) continue;
        for (let px = rx0; px < rx1; px++) {
          const wx = Math.max(0, Math.min(px + 1, sx1) - Math.max(px, sx0));
          if (wx <= 0) continue;
          const w = wx * wy;
          sum += yPlane[py * imgW + px] * w;
          wt += w;
        }
      }
      block[br * BLOCK_SIZE + bc] = wt > 0 ? sum / wt : yPlane[ry0 * imgW + rx0];
    }
  }
  return block;
}

export function embedBitInBlock(block: Float32Array, bitChar: string): Float32Array {
  const dct = dct2D(block);
  const idxA = COEF_A_R * BLOCK_SIZE + COEF_A_C;
  const idxB = COEF_B_R * BLOCK_SIZE + COEF_B_C;
  const a = dct[idxA];
  const b = dct[idxB];
  const diff = a - b;
  let binIndex = Math.round(diff / QUANT_STEP);
  const targetParity = bitChar === "1" ? 1 : 0;
  if (((binIndex % 2) + 2) % 2 !== targetParity) {
    binIndex += diff >= binIndex * QUANT_STEP ? 1 : -1;
  }
  const targetDiff = binIndex * QUANT_STEP;
  const delta = (targetDiff - diff) / 2;
  dct[idxA] = a + delta;
  dct[idxB] = b - delta;
  return idct2D(dct);
}

export function extractBitFromBlock(block: Float32Array): number {
  const dct = dct2D(block);
  const idxA = COEF_A_R * BLOCK_SIZE + COEF_A_C;
  const idxB = COEF_B_R * BLOCK_SIZE + COEF_B_C;
  const diff = dct[idxA] - dct[idxB];
  const binIndex = Math.round(diff / QUANT_STEP);
  return ((binIndex % 2) + 2) % 2;
}
