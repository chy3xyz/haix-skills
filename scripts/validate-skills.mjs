#!/usr/bin/env node
// Validates the public skill catalog: structure, frontmatter and safety rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = path.join(root, 'skills');
const errors = [];
const warnings = [];

const banned = [
  { pattern: /\/Users\//, label: 'absolute macOS user path' },
  { pattern: /~\.hermes|~\.heysen/, label: 'personal tool path' },
  { pattern: /AKIA[0-9A-Z]{16}/, label: 'AWS access key' },
  { pattern: /sk-[A-Za-z0-9]{24,}/, label: 'API key' },
  { pattern: /ghp_[A-Za-z0-9]{30,}/, label: 'GitHub token' },
  { pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, label: 'private key' },
  { pattern: /heng\s?sheng|恒盛|baiyun|smartfin|hermes/i, label: 'internal brand/tool name' },
  { pattern: /openclaw|clawhub|claude desktop|~\.claude/i, label: 'retired runtime adaptation' },
];

const allowedEmails = /@(example\.(com|org)|email\.com|abcinsurance\.com|test\.com)$/i;

function fail(message) {
  errors.push(message);
}

if (!fs.existsSync(skillsDir)) fail('missing skills/ directory');

const slugs = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

if (slugs.length === 0) fail('skills/ has no skill folders');

for (const slug of slugs) {
  const file = path.join(skillsDir, slug, 'SKILL.md');
  if (!fs.existsSync(file)) {
    fail(`${slug}: missing SKILL.md`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  if (!text.startsWith('---')) {
    fail(`${slug}: SKILL.md must start with frontmatter`);
    continue;
  }
  const end = text.indexOf('\n---', 3);
  if (end < 0) {
    fail(`${slug}: frontmatter is not closed`);
    continue;
  }
  const frontmatter = text.slice(3, end);
  const name = /^name:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
  const description = /^description:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
  if (name !== slug) fail(`${slug}: frontmatter name is ${name || '(missing)'}`);
  if (!description) fail(`${slug}: frontmatter description is missing`);
  else if (!/^use when/i.test(description)) warnings.push(`${slug}: description should start with "Use when"`);

  for (const bannedItem of banned) {
    if (bannedItem.pattern.test(text)) fail(`${slug}: contains ${bannedItem.label}`);
  }
  for (const match of text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)) {
    if (!allowedEmails.test(match[0])) fail(`${slug}: non-example email ${match[0]}`);
  }
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}
console.log(`validated ${slugs.length} skills`);
