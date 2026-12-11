#!/usr/bin/env node
'use strict';

// Safety lint for the public skill catalog. Flags over-promising language,
// missing compliance guardrails and hardcoded tax figures that need review.

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const skillsDir = path.join(root, 'skills');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));
const version = registry.version;

const risky = [
  { pattern: /guaranteed?\s+(return|income|approval|acceptance)/gi, label: 'guaranteed outcome' },
  { pattern: /risk[- ]free/gi, label: 'risk-free claim' },
  { pattern: /100%\s*(approval|acceptance|guaranteed|通过|承保)/gi, label: '100% outcome' },
  { pattern: /保证(收益|承保|通过|获批)/g, label: '保证结果' },
  { pattern: /稳赚|零风险|包过/g, label: '稳赚/零风险' },
];

const SUPPRESS_LINE = /(禁止|不得|不要|不写|避免|切勿|红线|无\s|删除|BLOCK|block|拦截|措辞|承诺词|非保证|不承诺|无收益|「|」|forbidden|avoid|never|don't|do not|not allowed|prohibit|must not)/i;

const errors = [];
const warnings = [];
const dirs = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const id of dirs) {
  const file = path.join(skillsDir, id, 'SKILL.md');
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  const frontmatter = text.startsWith('---') ? text.split('---', 2)[1] : '';
  const declared = /^version:\s*(.+)$/m.exec(frontmatter)?.[1]?.trim();
  if (declared !== version) errors.push(id + ': version ' + declared + ' != registry ' + version);

  const isRulebook = /^compliance-/.test(id);
  if (!isRulebook) {
    for (const rule of risky) {
      rule.pattern.lastIndex = 0;
      let match;
      while ((match = rule.pattern.exec(text)) !== null) {
        const lineStart = text.lastIndexOf('\n', match.index) + 1;
        const lineEnd = text.indexOf('\n', match.index);
        const line = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd);
        if (SUPPRESS_LINE.test(line)) continue;
        errors.push(id + ': ' + rule.label + ' | ' + line.trim().slice(0, 120));
      }
    }
  }

  for (const line of text.split(/\r?\n/)) {
    const exemptionAmount = /"federalExemption"\s*:\s*\d+/.test(line)
      || /免税额[^0-9]{0,12}[$]?[\d,]{6,}/.test(line)
      || /exemption[^0-9]{0,12}[$]?\d+(\.\d+)?M/i.test(line);
    if (exemptionAmount && !/(逐年|核对|current|verify)/i.test(line)) {
      warnings.push(id + ': stale tax number without a review note');
    }
  }

  const compliance = /## 合规与边界\n([\s\S]*?)(?=\n## |$)/.exec(text)?.[1]?.trim() || '';
  if (compliance.length < 30) warnings.push(id + ': compliance section is very short');
  if (!/carrier|保单|CPA|律师|税务|监管|州法|披露|HIPAA|合规|授权|审计|持牌|委任/i.test(compliance)) {
    warnings.push(id + ': compliance section may lack concrete guardrails');
  }
}

for (const warning of warnings) console.warn('warn: ' + warning);
if (errors.length) {
  for (const error of errors) console.error('error: ' + error);
  process.exit(1);
}
console.log('linted ' + dirs.length + ' skills at ' + version);
