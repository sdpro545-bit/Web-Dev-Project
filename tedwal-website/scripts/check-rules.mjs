import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIRS = ["app", "components", "data"];

const BANNED_WORDS = [
  "scope",
  "quote",
  "unleash",
  "elevate",
  "seamless",
  "cutting edge",
  "revolutionize",
  "game changer",
  "tapestry",
  "delve",
  "holistic",
  "synergy",
  "world class",
  "best in class",
  "leverage",
];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full);
  }
  return results;
}

let failures = 0;

for (const dir of TARGET_DIRS) {
  const fullDir = path.join(ROOT, dir);
  if (!fs.existsSync(fullDir)) continue;
  for (const file of walk(fullDir)) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(ROOT, file);

    if (/[—–]/.test(content) || /\s-\s/.test(content)) {
      console.error(`FAIL [dash]: ${rel}`);
      failures++;
    }

    for (const word of BANNED_WORDS) {
      const re = new RegExp(`\\b${word}\\b`, "i");
      if (re.test(content)) {
        console.error(`FAIL [banned word "${word}"]: ${rel}`);
        failures++;
      }
    }
  }
}

const mobileMenu = fs.readFileSync(
  path.join(ROOT, "components", "MobileMenu.tsx"),
  "utf8"
);
if (/Pinnock|Lekki|Lagos|tel:|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(mobileMenu)) {
  console.error("FAIL [MobileMenu]: must not contain address, phone, or email");
  failures++;
}

if (failures > 0) {
  process.exit(1);
}
console.log("ALL RULE CHECKS PASSED");
