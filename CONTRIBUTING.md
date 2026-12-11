<!--
  Author: Heysen AIX maintainers
  License: Apache-2.0
-->

# Contributing to haix-skills

Thanks for improving the catalog. Every skill is executable guidance for an AI
agent, so clarity, safety and verifiable outputs matter more than prose.

## Add or change a skill

1. Create `skills/<slug>/SKILL.md`; `<slug>` must equal the frontmatter `name`.
2. Keep the frontmatter minimal:

   ```yaml
   ---
   name: client-audit-sop
   description: Use when the user asks to audit CRM data quality, ...
   ---
   ```

3. Put reusable references under `references/` and deterministic helpers under
   `scripts/`. Scripts must run offline unless the skill explicitly documents a
   public API and requires the user to supply their own key.
4. Update `registry.json` (or run `node scripts/build-registry.mjs`).
5. Run `node scripts/validate-skills.mjs` and open a pull request.

## Runtime neutrality

Skills target DSH (DeepSeek Harness) and must not carry adaptations for retired
kernels such as Hermes or OpenClaw: no Claude/OpenClaw tool names, no
`~/.hermes` or `~/.claude` paths. Describe capabilities ("use the file tool",
"run a command") rather than one runtime's tool identifiers.

## Required quality bar

- Trigger words first: the description must say *when* to use the skill.
- Define inputs, outputs and a stop condition; prefer tables, JSON contracts
  and checklists over vague advice.
- Mark every example with fictional names, policies and amounts.
- State jurisdictional scope (US states, carriers, lines of business).
- Any compliance or legal statement must point to the authoritative source and
  tell the agent to verify the current rule.

## Forbidden content

- Real client data, PII, policy numbers, SSNs, phone numbers or emails.
- API keys, tokens, passwords, private keys or cookies.
- Internal hostnames, private portals, local absolute paths (`/Users/...`).
- Carrier-confidential documents or third-party material without a compatible
  license.
- Claims that the agent gives legal, tax or underwriting decisions instead of
  preparing a licensed professional's work.

The validator fails on the patterns above; CI runs it on every pull request.

## Versioning

Use semver tags for releases. A skill's behavior change should be visible in
the changelog of that release, not silently rewritten in place.

## License

By contributing you agree your contribution is licensed under Apache-2.0.
