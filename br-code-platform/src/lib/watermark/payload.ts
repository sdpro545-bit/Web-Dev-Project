import crypto from "crypto";

export const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const ID_LEN = 6;
export const VERSION_BITS = 4;
export const ID_BITS = 32;
export const CRC_BITS = 16;
export const TOTAL_BITS = VERSION_BITS + ID_BITS + CRC_BITS; // 52 bits

export function generateBrId(): string {
  const bytes = crypto.randomBytes(ID_LEN);
  let res = "";
  for (let i = 0; i < ID_LEN; i++) {
    res += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return res;
}

export function normalizeBrId(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const clean = input.trim().toUpperCase().replace(/^BR-/, "");
  if (clean.length !== ID_LEN) return null;
  for (let i = 0; i < clean.length; i++) {
    if (ALPHABET.indexOf(clean[i]) === -1) return null;
  }
  return clean;
}

export function brIdToBigInt(brId: string): bigint {
  const clean = normalizeBrId(brId);
  if (!clean) {
    throw new Error(`Invalid BR-ID: ${brId}`);
  }
  let val = 0n;
  for (let i = 0; i < clean.length; i++) {
    val = (val << 5n) | BigInt(ALPHABET.indexOf(clean[i]));
  }
  return val;
}

export function bigIntToBrId(val: bigint): string {
  const chars: string[] = [];
  let current = val;
  for (let i = 0; i < ID_LEN; i++) {
    chars.push(ALPHABET[Number(current & 0x1fn)]);
    current >>= 5n;
  }
  return chars.reverse().join("");
}

export function crc16Bits(dataBits: string): number {
  const byteCount = Math.ceil(dataBits.length / 8);
  const val = BigInt("0b" + dataBits);
  const bytes = new Uint8Array(byteCount);
  for (let i = byteCount - 1; i >= 0; i--) {
    bytes[i] = Number((val >> BigInt((byteCount - 1 - i) * 8)) & 0xffn);
  }
  let crc = 0xffff;
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) {
      if (crc & 0x8000) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc;
}

export function encodePayload(brId: string, version = 1): string {
  const idInt = brIdToBigInt(brId);
  const versionBits = version.toString(2).padStart(VERSION_BITS, "0");
  const idBits = idInt.toString(2).padStart(ID_BITS, "0");
  const body = versionBits + idBits;
  const crc = crc16Bits(body);
  const crcBits = crc.toString(2).padStart(CRC_BITS, "0");
  return body + crcBits;
}

export function decodePayload(bits: string): {
  version: number;
  raw_id: string;
  br_id: string;
} {
  if (bits.length !== TOTAL_BITS) {
    throw new Error(`Expected ${TOTAL_BITS} bits, got ${bits.length}`);
  }
  const versionBits = bits.slice(0, VERSION_BITS);
  const idBits = bits.slice(VERSION_BITS, VERSION_BITS + ID_BITS);
  const crcBits = bits.slice(VERSION_BITS + ID_BITS);

  const version = parseInt(versionBits, 2);
  const idInt = BigInt("0b" + idBits);
  const crcRec = parseInt(crcBits, 2);
  const crcExp = crc16Bits(versionBits + idBits);

  if (crcRec !== crcExp) {
    throw new Error("CRC check failed");
  }
  const rawId = bigIntToBrId(idInt);
  return { version, raw_id: rawId, br_id: `BR-${rawId}` };
}
