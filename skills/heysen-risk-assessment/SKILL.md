---
name: heysen-risk-assessment
version: 1.19.1
description: Generate structured risk assessment questionnaires and exposure analyses for commercial insurance underwriting.
---

# heysen-risk-assessment — Insurance Risk Assessment & Exposure Analysis

Generate structured risk assessment questionnaires and exposure analyses for commercial insurance underwriting.

## When to Use

- New business submission to carriers
- Pre-renewal exposure review
- Client risk management consultation
- Coverage gap analysis for existing accounts
- M&A due diligence (insurance review)

## Line-of-Business Questionnaires

### General Liability
- Operations description and classification codes
- Annual revenue/payroll/subcontractor costs
- Completed operations exposure
- Products/completed ops hazard analysis
- Loss history (5 years valued)
- Contractual risk transfer practices
- Additional insured requirements from upstream

### Commercial Property
- Construction type, age, updates
- Protection class (PC) and fire district
- Values: Building, BPP, Business Income
- COPE data (Construction, Occupancy, Protection, Exposure)
- Natural hazard exposure (flood zone, EQ zone, wind)
- Sprinkler system details and ITM compliance
- Vacancy rates

### Workers Compensation
- Governing class codes and payroll by class
- Experience mod worksheet analysis
- Loss control practices and safety programs
- Return-to-work program
- Subcontractor WC verification process
- Drug-free workplace certification

### Commercial Auto
- Fleet size and vehicle types
- Radius of operations
- Driver MVR review policy
- DOT compliance (if applicable)
- Cargo/loading exposure
- Auto ID card requirements by state

### Cyber Liability
- Annual revenue and record count
- Type of data stored (PII, PHI, PCI)
- Security controls (MFA, EDR, backups)
- Incident response plan
- Prior incidents/breaches
- Third-party vendor risk management

### Professional Liability / E&O
- Professional services description
- Contractual liability assumptions
- Claims history
- Risk management procedures
- Client contract review process

## Output Format

### Risk Profile Summary
```
Insured: [Name]
Industry: [NAICS/SIC]
Operations: [Description]
Total Insurable Values: $[Amount]
Total Payroll: $[Amount]
Total Revenue: $[Amount]
Experience Mod: [X.XX]

Risk Score by Line:
- GL: [High/Med/Low] — [key concern]
- Property: [High/Med/Low] — [key concern]
- WC: [High/Med/Low] — [key concern]
- Auto: [High/Med/Low] — [key concern]
- Cyber: [High/Med/Low] — [key concern]
```

### Coverage Recommendations
Per line: recommended limits, deductibles, sub-limits, endorsements, and market suggestions (standard vs E&S).

### Loss Control Recommendations
Prioritized list of risk improvements that could lower premiums.