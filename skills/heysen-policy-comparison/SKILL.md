---
name: heysen-policy-comparison
version: 1.19.0
description: Compare multiple insurance policies side-by-side and generate structured difference analysis.
---

# heysen-policy-comparison — US Insurance Policy Comparison

Compare multiple insurance policies side-by-side and generate structured difference analysis.

## When to Use

- Agent has quotes from 2+ carriers for the same risk
- Client asks "which policy is better?"
- Renewal review: comparing expiring vs new policy
- Cross-selling: showing gaps in current coverage

## How to Use

### Step 1: Extract Policy Data

Parse policy documents (PDF, DEC page, quote summary) and extract structured fields:

| Field | Description |
|-------|-------------|
| Carrier | Insurance company name |
| Policy Type | GL / Property / Auto / WC / E&O / D&O / Cyber / Umbrella |
| Limits | Per occurrence / aggregate limits |
| Deductibles | SIR or standard deductible amounts |
| Premium | Annual premium, fees, taxes |
| Coverage Features | Additional insured, waiver of subrogation, etc. |
| Exclusions | Key exclusions to highlight |
| Endorsements | Notable endorsements and their effect |
| Rating Basis | Payroll / sales / units / sq ft |
| Effective Date | Policy period |

### Step 2: Generate Comparison Matrix

Output a markdown comparison table:

```
| Feature | Policy A (Carrier X) | Policy B (Carrier Y) | Winner |
|---------|---------------------|---------------------|--------|
| Premium | $12,500 | $11,200 | B |
| GL Limit | $1M/$2M | $1M/$2M | Tie |
| Deductible | $1,000 | $2,500 | A |
| ... | | | |
```

### Step 3: Highlight Critical Findings

- **Coverage Gaps**: What's missing that should be there
- **Cost Differences**: TCO comparison including hidden fees
- **Carrier Ratings**: AM Best rating comparison
- **Service Differentiators**: Claims handling, risk control, local presence

### Step 4: Recommendation

Provide a clear recommendation with reasoning:
1. Best overall value
2. Best coverage breadth  
3. Best for specific risk profile
4. Negotiation leverage points

## Output Format

```markdown
# Insurance Policy Comparison

## Executive Summary
[2-3 sentence overview]

## Carrier Overview
| | Policy A | Policy B |
|---|---------|---------|
| Carrier | | |
| AM Best | | |
| Policy # | | |

## Coverage Comparison
[Structured table]

## Premium Breakdown
[Premium + fees + taxes comparison]

## Coverage Gap Analysis
[What's missing, what's weak]

## Recommendation
[Clear recommendation with rationale]

## Next Steps
[Action items for the agent]
```

## Pro Tips

- Always ask for the DEC page (Declarations) — it has the most structured data
- When comparing, normalize to same rating basis first
- Umbrella/Excess policies: compare attachment points and follow-form provisions
- For multi-line accounts, compare by line AND by total program cost
- Flag any non-concurrent effective dates — can create coverage gaps