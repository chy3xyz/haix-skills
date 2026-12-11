#!/usr/bin/env node
'use strict';

// Verifies the published skill store end to end without launching Electron:
//   - catalog schema and count
//   - every zip downloads, matches its sha256 and contains <id>/SKILL.md
//   - frontmatter name/version match the catalog
//
//   node scripts/verify-skill-store.cjs [catalog-url]

const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const catalogUrl = process.argv[2] || process.env.SKILL_STORE_CATALOG_URL || 'https://aix.heysen.io/skill-store/skill-store.json';
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'haix-verify-'));

function fail(message) {
  console.error('[verify-skill-store] FAIL ' + message);
  process.exitCode = 1;
}

function curl(url, outFile) {
  return execFileSync('curl', ['-sS', '-L', '--max-time', '120', url, ...(outFile ? ['-o', outFile] : [])], { encoding: 'utf8' });
}

(async () => {
  const catalog = JSON.parse(curl(catalogUrl));
  const entries = catalog?.data?.value?.marketplace;
  if (!Array.isArray(entries) || entries.length === 0) return fail('catalog has no marketplace entries');
  console.log('[verify-skill-store] catalog entries: ' + entries.length);

  let failures = 0;
  for (const entry of entries) {
    const zipPath = path.join(work, entry.id + '.zip');
    try {
      curl(entry.url, zipPath);
      const digest = crypto.createHash('sha256').update(fs.readFileSync(zipPath)).digest('hex');
      if (digest !== entry.sha256) { failures += 1; fail(entry.id + ' sha256 mismatch'); continue; }
      execFileSync('unzip', ['-q', '-o', zipPath, '-d', path.join(work, entry.id)]);
      const skillFile = path.join(work, entry.id, entry.id, 'SKILL.md');
      if (!fs.existsSync(skillFile)) { failures += 1; fail(entry.id + ' missing ' + entry.id + '/SKILL.md'); continue; }
      const text = fs.readFileSync(skillFile, 'utf8');
      const frontmatter = text.startsWith('---') ? text.split('---', 2)[1] : '';
      const name = /^name:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
      const version = /^version:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
      if (name !== entry.id) { failures += 1; fail(entry.id + ' frontmatter name is ' + name); }
      if (version !== entry.version) { failures += 1; fail(entry.id + ' version ' + version + ' != catalog ' + entry.version); }
    } catch (error) {
      failures += 1;
      fail(entry.id + ' ' + (error instanceof Error ? error.message : String(error)));
    }
  }
  console.log('[verify-skill-store] ' + (entries.length - failures) + '/' + entries.length + ' skills verified');
  if (failures > 0) process.exitCode = 1;
})();
