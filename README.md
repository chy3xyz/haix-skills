# Heysen AIX Insurance Skills

Open-source insurance-brokerage skills for AI agents. Each skill is a plain
SKILL.md folder written for DSH (DeepSeek Harness), the kernel used by Heysen
AIX. The same format remains portable to other agent runtimes that understand
frontmatter plus Markdown.

The catalog was extracted from the Heysen AIX desktop app, then generalized:
client records, internal endpoints, personal paths and credentials were removed.
Client names, policy numbers and carrier data in examples are fictional.

## What is included

- US life/health and P&C brokerage workflows: prospecting, client audit, plan
  design, underwriting prep, claims, benefits, commissions and compliance.
- Practical output contracts (tables, JSON hand-offs, checklists) that an agent
  can execute, not just prose.
- Compliance guardrails for insurance marketing (no promised returns, no
  misleading claims, state-rule reminders).

Not included: anything tied to a private CRM/portal or a specific company's
internal data. Those remain product integrations, not public skills.

## Install

```bash
git clone https://github.com/chy3xyz/haix-skills.git
# Copy into the skills directory your agent runtime reads, for example:
cp -R haix-skills/skills/client-audit-sop <agent-skills-dir>/
```

Keep the directory name equal to the skill `name` in `SKILL.md`; agents load
the frontmatter to route requests.

## Catalog
### Sales & marketing
| [prospect-research](skills/prospect-research) | Use when preparing for a first meeting with a business owner, professional or high-net-worth prospect, or when an agent needs a one-page brief with pain hypotheses, discovery questions and a compliant outreach angle. |
| [client-acquisition-campaign](skills/client-acquisition-campaign) | Use when an agent needs new clients within 30 days, is launching a niche campaign, or wants a tracked multi-channel plan with budget, weekly actions and cost per appointment. Produces a 30-day campaign calendar and scoreboard. |
| [seminar-webinar-planning](skills/seminar-webinar-planning) | Use when planning a client seminar, webinar or lunch-and-learn to generate leads or educate clients. Produces a six-week timeline, run of show, invitation copy, follow-up sequence and compliance checks. |
| [center-of-influence-program](skills/center-of-influence-program) | Use when building a repeatable referral pipeline with CPAs, estate or business attorneys, realtors, and P&C agents through education-first partnerships, a 30/60/90 launch, and a compliant tracking sheet. |
| [multicultural-market-playbook](skills/multicultural-market-playbook) | Use when planning growth in Chinese, Korean, Vietnamese, or Hispanic community segments, covering trust building, bilingual materials, event calendars, referral networks, staffing, metrics, and compliant translation. |

| Skill | Description |
|-------|-------------|
| [agency-xhs-specialist](skills/agency-xhs-specialist) | Use when planning Xiaohongshu (Little Red Book) content strategy, audience targeting, competitive analysis, or brand positioning for the Chinese-American market. |
| [outbound-strategist](skills/outbound-strategist) | Use when designing signal-driven outbound customer acquisition strategies, targeting overseas markets with evidence-based outreach and multi-tier signal prioritization. |
| [deal-strategist](skills/deal-strategist) | Use when evaluating sales deal health, running MEDDPICC qualification, preparing win plans, or diagnosing pipeline risks. Use when the user mentions deal strategy, competitive positioning, forecast accuracy, champion engagement, or pipeline review. Use when a deal is stuck, lost to "no decision", or facing known competition. |
| [sales-agent-coach](skills/sales-agent-coach) | Use when reviewing sales pipeline health, coaching sales agents, analyzing voice-CRM activities, or diagnosing deal confidence scores from pipeline data. |
| [internal-comms](skills/internal-comms) | Use when the user asks to write internal communications such as status reports, leadership updates, 3P updates, company newsletters, FAQs, incident reports, or project updates. |
| [notebooklm-ppt](skills/notebooklm-ppt) | Use when the user wants to generate a presentation using Google NotebookLM, create investor decks or client-facing slides with high-quality design, or automate NotebookLM through browser tools. |

### Client & CRM

| Skill | Description |
|-------|-------------|
| [client-audit-sop](skills/client-audit-sop) | Use when the user asks to audit CRM data quality, check client data cleanliness, identify clients needing follow-up, run a client audit SOP, or prioritize sales outreach based on data health signals. |
| [crm-full-sop](skills/crm-full-sop) | Use when executing post-sale follow-up workflows, trigger monitoring, Lapse prevention, or pipeline health checks. Use when the user mentions 售后, 跟进, trigger, Lapse, 行为信号, or daily CRM operations. |
| [ip-form-elicitation](skills/ip-form-elicitation) | Use when a 华人保险代理人 expresses interest in 小红书, client acquisition, personal IP building, or social media presence. Use when starting the HumanSmart onboarding flow to collect structured Q1-Q15 IP data. |
| [ip-analyzer](skills/ip-analyzer) | Use when analyzing a completed agent IP form from ip-form-elicitation. Use when generating archetype tags, story capital assessment, content pillar mapping, or insurance narrative path selection for 小红书 agent positioning. |
| [plan-generator](skills/plan-generator) | Use when the user needs a 小红书 L1 operational plan based on a completed IP analysis. Use when ip-analyzer has produced a design-input JSON and the next step is execution planning. Use when generating account positioning, content calendars, interaction SOPs, or weekly rhythms for 小红书 agents. Use when the user says 生成方案, 运营计划, 养号期安排, 选题日历, or L1 plan. |

### Client growth & retention
| [retention-nurture](skills/retention-nurture) | Use when clients have gone quiet, when a book-of-business audit flags at-risk accounts, or when an agent needs a 90-day nurture cadence that protects renewals and opens reviews without pressure. |
| [client-portal-content](skills/client-portal-content) | Use when building or refreshing a client portal and monthly content operation for a US life insurance agency, including content pillars, a 3-month calendar, segmented email/WeChat/SMS templates, and open/reply/appointment metrics. |

| Skill | Description |
|-------|-------------|
| [needs-analysis](skills/needs-analysis) | Use when a client asks how much life insurance they need, when preparing a needs-based sales conversation, or when reviewing existing coverage for a gap. Calculates DIME and human-life-value ranges and turns them into a coverage recommendation. |
| [client-annual-review](skills/client-annual-review) | Use when preparing an annual policy review, a renewal or coverage-check meeting, or a retention conversation for an existing client. Produces a review agenda, coverage gap findings, cross-sell signals and a follow-up plan. |
| [book-of-business-audit](skills/book-of-business-audit) | Use when an agent wants to grow or de-risk a book of business, prioritize outreach for the next quarter, or understand retention, cross-sell and commission concentration. Works from the business dashboard data: clients, policies, commissions and team. |
| [referral-program](skills/referral-program) | Use when an agent wants more qualified referrals, designs a referral program, or prepares the referral ask after a claim, review or policy delivery. Produces talking scripts, partner targets, a tracking table and a 30-day plan. |
| [client-onboarding](skills/client-onboarding) | Use when a new client has just signed or a policy has been issued and needs delivery, document collection, portal setup and a 30-60-90 follow-up plan. Produces a welcome packet, delivery meeting agenda and follow-up schedule. |

### Business operations
| [buy-sell-planning](skills/buy-sell-planning) | Use when a business has multiple owners and needs a funded buy-sell agreement, when a partner is retiring or dying, or when an existing agreement is unfunded. Compares cross-purchase, redemption and wait-and-see structures and quantifies the funding gap. |
| [business-valuation](skills/business-valuation) | Use when a business owner needs a valuation range for a buy-sell agreement, partner exit, estate planning or key-person analysis. Normalizes owner compensation and compares income, market and asset approaches with clear assumptions. |
| [agency-succession-planning](skills/agency-succession-planning) | Use when an agency owner plans to retire or sell, needs a continuity plan for death or disability, or is preparing a book transfer. Produces a readiness score, buyer options, carrier/client transition steps and a 12-24 month timeline. |
| [key-person-insurance](skills/key-person-insurance) | Use when a business depends on one or a few people and needs to quantify the economic loss, size coverage, choose an ownership structure, document 101(j) notice and consent, and coordinate with buy-sell and estate plans. |
| [executive-benefits](skills/executive-benefits) | Use when designing or reviewing an executive compensation package that layers 409A deferred comp, 162 bonus, split-dollar, COLI/BOLI, group carve-out, golden handcuffs or key person coverage, and needs a tax, accounting and ERISA/securities comparison with an implementation checklist. |
| [business-owner-exit](skills/business-owner-exit) | Use when a business owner is preparing to retire or sell within 12–24 months and needs a coordinated readiness, valuation-gap, buy-sell, succession, estate and tax-structure plan. |
| [commercial-risk-audit](skills/commercial-risk-audit) | Use when auditing a business client's insurance program across property, liability, umbrella, cyber, workers comp, group benefits, key person and buy-sell, or when mapping coverage gaps and sizing cost and priority for a commercial account. |
| [agency-mergers-acquisitions](skills/agency-mergers-acquisitions) | Use when an agency screens acquisition targets, values a book of business, negotiates an LOI, or plans post-close integration for an insurance agency merger or book purchase. |

| Skill | Description |
|-------|-------------|
| [annual-business-plan](skills/annual-business-plan) | Use when an agent sets yearly revenue or production goals, needs to translate a commission target into weekly activity, or wants a quarterly plan with a scoreboard and review cadence. Connects commission-forecast output to daily prospecting and service work. |

### Team & training
| [team-performance-review](skills/team-performance-review) | Use when running monthly or quarterly reviews for producers and staff, addressing underperformance, or designing a scorecard that connects activity to results. Produces a scorecard, 1:1 agenda, improvement plan and documentation trail. |
| [comp-plan-design](skills/comp-plan-design) | Use when an agency or team leader designs or revises producer compensation, compares 1099 versus W2, or models split, base plus commission, subsidy, renewal trail, vesting, override, chargeback, and break-even cost for a plan comparison. |
| [producer-mentoring](skills/producer-mentoring) | Use when an experienced producer or team lead onboards and coaches a new insurance producer through a 30/60/90 skill map, weekly 1:1s, joint-call observation, script drills, and activity accountability. |

| Skill | Description |
|-------|-------------|
| [team-recruiting](skills/team-recruiting) | Use when an agent or agency wants to recruit licensed or pre-licensed producers, design an interview scorecard, or run a 90-day onboarding plan that reduces early turnover. Produces a candidate profile, interview flow and onboarding calendar. |

### Advanced planning
| [annuity-income-planning](skills/annuity-income-planning) | Use when a client needs guaranteed retirement income, is comparing MYGA/FIA/VA/RILA products, or wants to turn savings into a paycheck. Builds an income gap, compares annuity structures and flags tax, fee and suitability issues. |
| [long-term-care-planning](skills/long-term-care-planning) | Use when a client is worried about nursing home or home-care costs, is comparing traditional LTC, hybrid life/LTC or chronic illness riders, or needs a plan that does not rely on Medicaid. Estimates the care gap and compares funding options. |
| [medicare-planning](skills/medicare-planning) | Use when a client is turning 65, retiring, losing employer coverage, or comparing Medicare Advantage with Medigap and Part D. Builds an enrollment timeline, cost comparison and prescription review, and flags CMS marketing rules. |
| [iul-illustration-review](skills/iul-illustration-review) | Use when reviewing an in-force IUL illustration, checking whether premiums are adequate, comparing guaranteed vs illustrated values, or explaining why a policy may lapse. Audits charges, crediting assumptions, loans and death benefit options. |
| [premium-financing](skills/premium-financing) | Use when an HNW client, business owner, or estate planning case needs large-face life insurance funded by a bank loan, split-dollar, or employer-owned policy, or when reviewing an existing premium-financed policy for leverage, collateral calls, lapse, and tax exposure. |
| [medicare-aep-campaign](skills/medicare-aep-campaign) | Use when planning or running a Medicare Annual Enrollment Period (Oct 15–Dec 7) campaign, from compliant lead sourcing and SOA/TPMO call rules to a 6-week countdown, list segmentation, household comparisons, and weekly pacing metrics. |
| [case-design-optimizer](skills/case-design-optimizer) | Use when a client must choose between IUL, GUL and whole life under one premium budget, or when existing carrier illustrations must be compared on guaranteed values, funding level, and loan/lapse sensitivity before any recommendation. |
| [special-needs-planning](skills/special-needs-planning) | Use when a client has a child or dependent with a disability and needs a special needs trust, compliant life insurance ownership and beneficiary designations, SSI/Medicaid eligibility review, trustee selection, a letter of intent, and estate planning coordination. |
| [estate-tax-liquidity](skills/estate-tax-liquidity) | Use when a client's estate tax bill may exceed ready cash, when illiquid real estate or closely held business interests dominate the balance sheet, or when life insurance, an ILIT, Section 6166 deferral or a buy-sell agreement must fund that tax. Produces a liquidity gap table and a funding plan JSON. |
| [charitable-planning](skills/charitable-planning) | Use when a client wants to give to charity while cutting income or estate tax, when concentrated low-basis assets or a business interest need a tax-efficient exit, or when a DAF, CLAT, CRT, private foundation or charitable life insurance design must coordinate with the estate and buy-sell plan. |
| [elder-care-coordination](skills/elder-care-coordination) | Use when an aging client or family needs one coordinated care plan covering family meetings, POA/healthcare proxy readiness, care options and costs, Medicare/Medicaid basics, home safety, medication and appointment logistics, and family conflict. |
| [annuity-surrender-review](skills/annuity-surrender-review) | Use when a client may surrender, replace, or 1035-exchange an existing annuity and the review must compare surrender charges, MVA, rider value, replacement costs, tax impact, and break-even before a suitability decision. |
| [estate-freeze-idgt](skills/estate-freeze-idgt) | Use when a client's estate is likely to outgrow the exemption and needs an IDGT installment sale, a GRAT, FLP/LLC valuation discounts, or ILIT private financing, or when an existing freeze must be stress-tested against IRS valuation and estate-inclusion risk. |

| Skill | Description |
|-------|-------------|
| [estate-planning-coordination](skills/estate-planning-coordination) | Use when a client has estate tax exposure, needs an ILIT or trust-owned policy, is reviewing beneficiaries across will/trust/insurance, or when life insurance must coordinate with attorneys and CPAs. Produces an estate gap view, ownership options and a professional coordination plan. |
| [disability-income-planning](skills/disability-income-planning) | Use when a professional or business owner needs individual disability income coverage, when group LTD leaves a gap, or when a client asks how they would pay bills if they could not work. Calculates the income gap and compares DI policy design tradeoffs. |

### Operations
| [policy-review-batch](skills/policy-review-batch) | Use when an agent must run annual policy reviews across an entire book at once - screening a dashboard export for expiring policies, stale beneficiaries, high loan ratios, failed drafts, single-policy and elderly households - then scoring, sequencing outreach, sampling for human review and returning a batch list with a 30-day plan. |
| [lapse-prevention-playbook](skills/lapse-prevention-playbook) | Use when a policy shows lapse risk signals such as failed premium drafts, a high loan-to-cash-value ratio, unpaid premium inside the grace window, long client silence, advanced age or beneficiary anomalies, or when a carrier grace or lapse notice arrives, to score the risk, run a 30/60/90 intervention cadence and return a risk roster with an action plan. |
| [policy-audit-fee-based](skills/policy-audit-fee-based) | Use when a fee-only advisor, RIA, or CPA firm needs a paid, conflict-disclosed review of a client's in-force life insurance policy under a flat, hourly, or retainer engagement, covering scope, cost/benefit, guaranteed values, loans, alternatives, and a written audit report without product ranking or performance promises. |
| [client-advocacy-escalation](skills/client-advocacy-escalation) | Use when a claim, underwriting decision or service request is stalled, denied without a cited policy provision, or repeatedly mishandled and the client needs a documented escalation from the carrier frontline through supervisor and formal complaint to a state DOI complaint, with evidence, deadlines, written notices and expectation management. |

| Skill | Description |
|-------|-------------|
| [carrier-appointment](skills/carrier-appointment) | Use when onboarding with a new carrier, adding a state appointment, reconciling commission statements, or maintaining contracts and certifications. Produces a contracting checklist, appointment tracker and commission discrepancy workflow. |
| [policy-service-request](skills/policy-service-request) | Use when a client asks to change a beneficiary, address, bank draft, premium mode, ownership or loan, or needs a reinstatement, surrender or policy copy. Triages the request, lists forms and authority checks, and tracks the carrier ticket. |

### Underwriting
| [case-submission](skills/case-submission) | Use when a client is ready to apply and the case must be submitted to a carrier, or when an application keeps getting requirements. Assembles a carrier-ready submission package, checks required documents and produces the underwriter cover note. |
| [impaired-risk-underwriting](skills/impaired-risk-underwriting) | Use when a client has a health condition, hazardous occupation or prior decline/rating, and needs a realistic carrier shortlist, an informal inquiry packet or a reconsideration plan. Organizes records, flags underwriting concerns and sets expectations without promising an offer. |
| [advanced-underwriting-negotiation](skills/advanced-underwriting-negotiation) | Use when a carrier returns a rated, modified, postponed or declined offer and the case needs negotiation, a table shave, flat extra removal or a formal reconsideration backed by new evidence. |

| Skill | Description |
|-------|-------------|
| [underwriting-risk-questionnaire](skills/underwriting-risk-questionnaire) | 团体 / 个人险承保风险问卷。按险种 / 额度 / 职业动态产出定制问卷 + 风险评分（0-100）。触发词：risk questionnaire、问卷、风险评分、underwriting intake、submission questionnaire、UW 问卷。 |
| [underwriting-market-match](skills/underwriting-market-match) | 承保市场匹配。风险画像 + 客户偏好 → 调 the policy portal portal / E&S market 候选 carriers → 排序 + 对比表 + 转介理由。触发词：market match、carrier match、放置市场、admitted vs E&S、carrier ranking、market fit。 |
| [underwriting-decision-letter](skills/underwriting-decision-letter) | 承保决定信。承保结论（接受 / 附条件 / 拒保） + 风险点 → **3 版**核保决定信（accept / modified / decline），**每版出 2 个版本**（合规版 + 客情版）。触发词：核保决定、UW decision、accept、modified、declined、quote letter、declination letter。 |

### Claims

| Skill | Description |
|-------|-------------|
| [claims-fnol-intake](skills/claims-fnol-intake) | 理赔第一现场报案受理（FNOL）。把来电录音/笔记/口述转成结构化 FNOL 记录。触发词：报案、FNOL、第一现场、出险。 |
| [claims-documentation-pack](skills/claims-documentation-pack) | 理赔资料包准备。根据 FNOL + 保单号生成资料清单（POI、医疗单据、警方报告、照片），缺项用红色标记，并附模板链接。触发词：资料包、清单、缺项、POI、proof of identity、所需材料。 |
| [claims-status-tracker](skills/claims-status-tracker) | 理赔进度跟踪。以 claim ID 拉取时间线 + 当前节点 + 下一步 + 异常预警（超时 / 缺料 / 风控命中）。触发词：进度、claim、状态、时间线、跟进、case status。 |
| [claims-settlement-narrative](skills/claims-settlement-narrative) | 理赔结案文档。同一案件产出 3 个版本（结案报告/拒赔通知/客户沟通话术），语气 + 长度可调（formal\|casual × short\|medium\|long）。触发词：结案、拒赔通知、settlement、denial、narrative、客户信、close-out。 |

### Employee benefits

| Skill | Description |
|-------|-------------|
| [benefits-rfp-composer](skills/benefits-rfp-composer) | 团体福利 RFP 撰写。把客户行业 / 规模 / 预算 / 现有 plan 转成 carrier 可直接评审的 Request for Proposal 全文 + 评估矩阵模板。触发词：RFP、询价、提案邀请、benefits bid、carrier quote、方案征集。 |
| [benefits-renewal-strategy](skills/benefits-renewal-strategy) | 团体福利续保策略。当前 plan + 续保日期 + 理赔历史 + 利用率 → 输出续保建议（保/调/换）+ 对客话术 + 与原 carrier 谈判话术。触发词：续保、renewal、carrier change、switch carrier、negotiate、loss ratio。 |
| [benefits-employee-comms](skills/benefits-employee-comms) | 团体福利员工沟通。福利变更 + 生效日期 → 多语言 Open Enrollment 信件 / FAQ / 一页纸摘要，**必出** PDF 一页纸。触发词：open enrollment、员工信、OE letter、福利通知、员工公告、one-pager、open enrollment packet。 |

### Compliance & governance
| [compliance-marketing-review](skills/compliance-marketing-review) | Use when reviewing insurance marketing material - social posts, email, SMS, seminar decks, or landing pages - for FTC, state DOI, carrier, CMS Medicare, TCPA and CAN-SPAM compliance before publication. |
| [license-compliance-calendar](skills/license-compliance-calendar) | Use when building or maintaining a state-by-state license and compliance calendar for producers and agency entities, covering license renewals, CE credits, E&O, appointments, AML training, carrier product certifications, entity filings, 90/60/30/7-day reminders, owners, and audit evidence. |

| Skill | Description |
|-------|-------------|
| [compliance-auditor](skills/compliance-auditor) | Use when reviewing legal compliance, regulatory risks, or conducting contract audits for insurance brokerage, AI products, social media marketing, or token-related activities. |
| [compliance-guardrails](skills/compliance-guardrails) | Use when reviewing any AI-generated content for 小红书 before publication. Use when checking insurance, platform, political, or legal compliance boundaries. Use when any other skill produces output that touches regulated content. |
| [insurance-governance-multi-role](skills/insurance-governance-multi-role) | Use when the user asks about multi-role governance risks, role separation, conflict-of-interest mechanisms, authorization boundaries, or board governance analysis for the agency Group. |
| [heysen-state-compliance](skills/heysen-state-compliance) | Track state-specific insurance regulations, licensing requirements, and compliance deadlines. |

### Policy & commission
| [commission-forecast](skills/commission-forecast) | Use when an agent wants to forecast the next 12 months of commission income from the current policy book, plan cash flow, or test how lapse and product mix change revenue. Builds a month-by-month forecast from policies plus carrier commission assumptions. |
| [policy-loan-analysis](skills/policy-loan-analysis) | Use when a client has an IUL or whole life policy with a loan, is considering borrowing for retirement or business, or worries about a policy lapsing. Projects net cash value, death benefit and lapse risk under rate stress and lists remediation options. |
| [policy-1035-exchange](skills/policy-1035-exchange) | Use when a client considers replacing an in-force life or annuity policy through a 1035 exchange, or asks whether to keep, surrender, or replace an old policy, requiring old-policy audit, new-policy comparison, replacement disclosure, and tax and suitability checks. |
| [final-expense-planning](skills/final-expense-planning) | Use when a family or client needs to size funeral and final-expense needs, compare small-face whole life, simplified issue, and preneed options, or review beneficiary and funeral-home assignment before submission. |

| Skill | Description |
|-------|-------------|
| [heysen-acord-forms](skills/heysen-acord-forms) | Parse, validate, and generate standard ACORD forms used in US insurance broking. |
| [heysen-commission-calc](skills/heysen-commission-calc) | Calculate, compare, and project insurance commissions across carriers, lines, and scenarios. |
| [heysen-policy-comparison](skills/heysen-policy-comparison) | Compare multiple insurance policies side-by-side and generate structured difference analysis. |
| [heysen-risk-assessment](skills/heysen-risk-assessment) | Generate structured risk assessment questionnaires and exposure analyses for commercial insurance underwriting. |

### Training

| Skill | Description |
|-------|-------------|
| [ai-training-annotator](skills/ai-training-annotator) | Use when creating L2 training data annotations for AI model fine-tuning. Use when documenting why a plan decision was made, including input signals, rationale, and boundary conditions. |
| [training-quiz-maker](skills/training-quiz-maker) | Use when converting training content into an online quiz, deploying training assessments, or collecting and analyzing quiz responses for sales partner training. |

## Safety and compliance

- These skills help a licensed professional work faster; they do not replace
  legal, tax, or carrier underwriting advice.
- US state insurance rules change. Verify current regulations before relying on
  a compliance checklist.
- Never paste real client PII, policy numbers, or carrier-confidential documents
  into a skill example or a public issue.
- Marketing content must follow state advertising rules and carrier guidelines.

## Versioning and updates

`registry.json` lists the published skills and the catalog version. Tag releases
with semver (`v1.0.0`) and pull updates with `git pull`. Pin a commit when you
need reproducible behavior.


## Releasing to the skill store

The desktop marketplace reads a catalog generated from this repository. On a
tag push the `publish-store` workflow packages every skill, uploads it to S3,
invalidates CloudFront and verifies the published digests.

Required repository secrets:

| Secret | Purpose |
|---|---|
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` / `AWS_REGION` | upload credentials |
| `SKILL_STORE_BUCKET` | target bucket, e.g. `heysen-web-aix` |
| `CLOUDFRONT_DISTRIBUTION_ID` | distribution serving the bucket |
| `SKILL_STORE_BASE_URL` | public base URL of the store, e.g. `https://aix.heysen.io/skill-store` |

Manual release:

```bash
node scripts/publish-store.cjs --dry-run   # inspect the catalog
node scripts/publish-store.cjs             # upload + invalidate + verify
node scripts/verify-store.cjs              # full artifact check
```

Skills must carry a frontmatter `version` that matches the repository
release, otherwise clients cannot detect updates.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Validation runs in CI:
`node scripts/validate-skills.mjs`.

## License

Apache-2.0. See [LICENSE](LICENSE).
