// Lists English texts used in the storefront code that have no Tamil entry in src/i18n/ta.js.
// Run with: npm run check:i18n
// It reads t('...') calls, title/text/actionLabel/subtitle attributes and label: '...' entries.
// Texts that live in other lists (for example the home page perks) must be added to ta.js by hand.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import TA from '../src/i18n/ta.js';

// fileURLToPath handles spaces and Windows drive letters in the folder path.
const SRC = fileURLToPath(new URL('../src', import.meta.url));
const skip = (rel) => /admin/i.test(rel) || rel.startsWith('i18n');
const files = [];
(function walk(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        const rel = relative(SRC, p);
        if (e.isDirectory()) { if (!skip(rel)) walk(p); } else if (/\.(jsx|js)$/.test(e.name) && !/Admin/.test(e.name) && !skip(rel)) files.push(p);
    }
})(SRC);

const unescape = (s) => s.replace(/\\'/g, "'").replace(/\\"/g, '"');
const found = new Map();
const add = (text, file) => { const k = unescape(text); if (/[A-Za-z]/.test(k)) found.set(k, relative(SRC, file)); };
for (const f of files) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/\b(?:t|tr)\(\s*(['"])((?:\\.|(?!\1).)*)\1/g)) add(m[2], f);
    for (const m of s.matchAll(/\b(?:title|text|actionLabel|subtitle)="([^"]+)"/g)) add(m[1], f);
    for (const m of s.matchAll(/label: '([^']+)'/g)) add(m[1], f);
}
const missing = [...found].filter(([k]) => !Object.prototype.hasOwnProperty.call(TA, k));
console.log(`${found.size} English texts checked, ${missing.length} without a Tamil entry.`);
missing.forEach(([k, f]) => console.log(`  "${k}"  (${f})`));
process.exit(missing.length ? 1 : 0);