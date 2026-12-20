import fs from 'node:fs';
import path from 'node:path';
import { I18N_NAMESPACES, SUPPORTED_LANGUAGE_CODES } from '../src/i18n/languages';

const LOCALES_DIR = path.join(process.cwd(), 'src', 'locales');

function flattenKeys(obj: unknown, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [key, val] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (typeof val === 'string') {
      out[nextKey] = val;
    } else if (val && typeof val === 'object' && !Array.isArray(val)) {
      Object.assign(out, flattenKeys(val, nextKey));
    }
  }
  return out;
}

function extractPlaceholders(str: string): string[] {
  const matches = str.match(/\{\{\s*[^}]+\s*\}\}/g) || [];
  return matches.map((m) => m.replace(/\s+/g, '')).sort();
}

let failures = 0;
let totalKeysChecked = 0;

for (const ns of I18N_NAMESPACES) {
  const enPath = path.join(LOCALES_DIR, 'en', `${ns}.json`);
  if (!fs.existsSync(enPath)) {
    console.error(`MISSING BASELINE: ${enPath}`);
    failures++;
    continue;
  }

  const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));
  const enFlat = flattenKeys(enData);
  const enKeys = Object.keys(enFlat);

  for (const lang of SUPPORTED_LANGUAGE_CODES) {
    const targetPath = path.join(LOCALES_DIR, lang, `${ns}.json`);
    if (!fs.existsSync(targetPath)) {
      console.error(`MISSING LOCALE FILE: ${lang}/${ns}.json`);
      failures++;
      continue;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
    } catch (err) {
      console.error(`INVALID JSON: ${lang}/${ns}.json -> ${(err as Error).message}`);
      failures++;
      continue;
    }

    const flat = flattenKeys(parsed);
    const missing = enKeys.filter((k) => !(k in flat) || !flat[k].trim());
    const extra = Object.keys(flat).filter((k) => !(k in enFlat));

    if (missing.length > 0) {
      console.error(`MISSING KEYS in ${lang}/${ns}.json (${missing.length}): ${missing.slice(0, 8).join(', ')}`);
      failures++;
    }
    if (extra.length > 0) {
      console.error(`EXTRA KEYS in ${lang}/${ns}.json (${extra.length}): ${extra.slice(0, 8).join(', ')}`);
      failures++;
    }

    for (const k of enKeys) {
      if (!(k in flat)) continue;
      totalKeysChecked++;
      const expectedVars = extractPlaceholders(enFlat[k]);
      const actualVars = extractPlaceholders(flat[k]);
      if (JSON.stringify(expectedVars) !== JSON.stringify(actualVars)) {
        console.error(
          `PLACEHOLDER MISMATCH in ${lang}/${ns}.json key "${k}": expected ${expectedVars.join(',')} got ${actualVars.join(',')}`,
        );
        failures++;
      }
    }
  }
}

console.log(`i18n Verification Complete: ${SUPPORTED_LANGUAGE_CODES.length} languages x ${I18N_NAMESPACES.length} namespaces | ${totalKeysChecked} localized strings checked | Failures: ${failures}`);
if (failures > 0) {
  process.exit(1);
}
