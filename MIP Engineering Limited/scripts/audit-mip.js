const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '..', 'src');
const bannedWords = [
  'scope',
  'quote',
  'quotes',
  'unleash',
  'elevate',
  'seamless',
  'cutting edge',
  'revolutionize',
  'game changer',
  'tapestry',
  'delve',
  'holistic',
  'synergy',
  'world class',
  'best in class',
  'leverage',
  'transform',
  'empower',
];

let violations = 0;

function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;

    // 1. Check em dash and en dash anywhere
    if (line.includes('\u2014') || line.includes('\u2013') || line.includes('\u2011')) {
      console.error(`[AUDIT] Illegal dash character in ${filePath}:${lineNum}`);
      violations++;
    }

    // 2. Check spaced hyphen " - " in text/comments (ignore JS arithmetic subtraction)
    const isCodeExpr = /[=+\/*<>]\s*$|[\w\d.)\]]\s+-\s+[\w\d.([]/.test(line) && !/["'>]/.test(line.split(' - ')[0]);
    if (line.includes(' - ') && !line.trim().startsWith('import ') && !line.includes('`') && !isCodeExpr) {
      console.error(`[AUDIT] Spaced hyphen in ${filePath}:${lineNum}: ${line.trim()}`);
      violations++;
    }

    // 3. Check banned words (word boundary, case insensitive)
    for (const word of bannedWords) {
      const regex = new RegExp(`\\b${word}\\b`, 'i');
      if (regex.test(line)) {
        // Ignore CSS transform property in style/className
        if (word === 'transform' && (line.includes('transform:') || line.includes('transition-transform') || line.includes('transform ') || line.includes('translate'))) {
          continue;
        }
        console.error(`[AUDIT] Banned word "${word}" in ${filePath}:${lineNum}: ${line.trim()}`);
        violations++;
      }
    }
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && /\.(ts|tsx|css)$/.test(entry.name)) {
      scanFile(full);
    }
  }
}

walk(srcDir);

// 4. MobileMenu test: ensure no address, phone, or email inside MobileMenu.tsx
const mobileMenuPath = path.join(srcDir, 'components', 'MobileMenu.tsx');
if (fs.existsSync(mobileMenuPath)) {
  const mm = fs.readFileSync(mobileMenuPath, 'utf8');
  if (/nobel|port harcourt|mailto:|tel:|@\w+/i.test(mm)) {
    console.error('[AUDIT] MobileMenu.tsx must not contain address, phone, or email.');
    violations++;
  }
}

if (violations > 0) {
  console.error(`Audit failed with ${violations} violation(s).`);
  process.exit(1);
} else {
  console.log('MIP Audit passed: 0 dashes, 0 banned words, MobileMenu clean.');
}
