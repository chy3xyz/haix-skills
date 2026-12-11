#!/usr/bin/env node
'use strict';

// Builds the haix-skills marketplace catalog and publishes it to the AIX bucket.
//
//   node scripts/publish-skill-store.cjs --repo /path/to/haix-skills
//   node scripts/publish-skill-store.cjs --repo ../haix-skills --dry-run
//
// Requires: `zip`, `aws` CLI, and credentials already exported (scripts/aws-new/00-env.sh).
// Produces: skill-store/v<version>/<id>.zip + skill-store/skill-store.json, then
// invalidates /skill-store/* on CloudFront and verifies the published digest.

const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const args = process.argv.slice(2);
function arg(name, fallback) {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}
const repo = path.resolve(__dirname, '..');
const bucket = arg('bucket', process.env.SKILL_STORE_BUCKET || 'heysen-web-aix');
const prefix = arg('prefix', 'skill-store');
const baseUrl = arg('base-url', process.env.SKILL_STORE_BASE_URL || 'https://aix.heysen.io/' + prefix).replace(/\/+$/, '');
const distribution = arg('distribution', process.env.CLOUDFRONT_DISTRIBUTION_ID || 'E162SO9IR63BL0');
const dryRun = args.includes('--dry-run');

function fail(message) {
  console.error('[publish-skill-store] ' + message);
  process.exit(1);
}

if (!fs.existsSync(path.join(repo, 'registry.json'))) fail('registry.json not found under ' + repo);
if (!fs.existsSync(path.join(repo, 'skills'))) fail('skills/ not found under ' + repo);

const registry = JSON.parse(fs.readFileSync(path.join(repo, 'registry.json'), 'utf8'));
const version = arg('version', 'v' + registry.version);
const skills = Array.isArray(registry.skills) ? registry.skills : [];
if (skills.length === 0) fail('registry has no skills');

// Category tags come from the README section tables.
function readTags() {
  const tags = new Map();
  const readme = path.join(repo, 'README.md');
  if (!fs.existsSync(readme)) return tags;
  let section = '';
  for (const line of fs.readFileSync(readme, 'utf8').split(/\r?\n/)) {
    if (line.startsWith('### ')) section = line.slice(4).trim();
    const m = /^\| \[([a-z0-9-]+)\]\(skills\//.exec(line);
    if (m && section) tags.set(m[1], [...(tags.get(m[1]) || []), section]);
  }
  return tags;
}
const tags = readTags();

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'haix-store-'));
const versionDir = path.join(work, version);
fs.mkdirSync(versionDir, { recursive: true });

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

const marketplace = [];
for (const skill of skills) {
  const id = skill.id;
  const src = path.join(repo, 'skills', id);
  if (!fs.existsSync(path.join(src, 'SKILL.md'))) {
    console.warn('[publish-skill-store] skip ' + id + ' (missing SKILL.md)');
    continue;
  }
  const zipPath = path.join(versionDir, id + '.zip');
  execFileSync('zip', ['-qr', zipPath, id, '-x', '*/node_modules/*', '-x', '*.DS_Store'], { cwd: path.join(repo, 'skills') });
  marketplace.push({
    id,
    name: id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    description: skill.description,
    tags: tags.get(id) || [],
    url: baseUrl + '/' + version + '/' + id + '.zip',
    version: registry.version,
    sha256: sha256(zipPath),
    source: { from: 'GitHub', url: 'https://github.com/chy3xyz/haix-skills', author: 'Heysen AIX' },
  });
}
if (marketplace.length === 0) fail('no skills packaged');

const catalog = { data: { value: { marketplace, marketTags: [], localSkill: [] } } };
const catalogPath = path.join(work, 'skill-store.json');
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
console.log('[publish-skill-store] packaged ' + marketplace.length + ' skills for ' + version + ' (' + work + ')');

if (dryRun) {
  console.log('[publish-skill-store] dry run; skipping upload');
  console.log(JSON.stringify(marketplace[0], null, 2));
  process.exit(0);
}

function aws(...params) {
  return execFileSync('aws', params, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

aws('s3', 'cp', catalogPath, 's3://' + bucket + '/' + prefix + '/skill-store.json',
  '--content-type', 'application/json', '--cache-control', 'no-cache, no-store, must-revalidate', '--only-show-errors');
aws('s3', 'cp', versionDir, 's3://' + bucket + '/' + prefix + '/' + version + '/', '--recursive',
  '--content-type', 'application/zip', '--cache-control', 'public, max-age=31536000, immutable', '--only-show-errors');
console.log('[publish-skill-store] uploaded to s3://' + bucket + '/' + prefix + '/');

const invalidationId = aws('cloudfront', 'create-invalidation', '--distribution-id', distribution,
  '--paths', '/' + prefix + '/*', '--query', 'Invalidation.Id', '--output', 'text').trim();
for (let i = 0; i < 40; i += 1) {
  const status = aws('cloudfront', 'get-invalidation', '--distribution-id', distribution,
    '--id', invalidationId, '--query', 'Invalidation.Status', '--output', 'text').trim();
  if (status === 'Completed') break;
  execFileSync('sleep', ['5']);
}
console.log('[publish-skill-store] invalidated /' + prefix + '/* (' + invalidationId + ')');

const published = JSON.parse(execFileSync('curl', ['-sS', '--max-time', '60', baseUrl + '/skill-store.json'], { encoding: 'utf8' }));
const entries = published?.data?.value?.marketplace;
if (!Array.isArray(entries) || entries.length !== marketplace.length) fail('published catalog size mismatch');
const probe = entries[0];
const downloaded = execFileSync('curl', ['-sS', '--max-time', '120', probe.url]);
const digest = crypto.createHash('sha256').update(downloaded).digest('hex');
if (digest !== probe.sha256) fail('published zip digest mismatch for ' + probe.id);
console.log('[publish-skill-store] verified ' + entries.length + ' skills; ' + probe.id + ' digest ok');
