# Iran Market Research Snapshot — 2026-12-28

**Mission:** SPARK-IRAN-ECOSYSTEM-001  
**Status:** DISCOVERY / SCREENING ONLY. This is not a verified legal, tariff, market-capacity or investment dataset.

## 1. Research observations

### 1.1 Guaranteed purchase: 1405 instrument lead

A 1405/01/29 Tasnim report says the Minister of Energy issued a letter to SATBA communicating 1405 rules and guaranteed-purchase rates for renewable electricity, citing Article 61 of the Energy Consumption Pattern Reform Law and other statutory bases. The report identifies the underlying ministerial instrument as the 1405 rules, but the signed original, complete annexes, exact capacity bands, adjustments, eligibility and current amendments must be obtained from the issuing authority before any rate is accepted.

Sources:
- Tasnim, 1405/01/29: https://www.tasnimnews.ir/fa/news/1405/01/29/3568594/ابلاغ-نرخ-جدید-خرید-برق-از-نیروگاه-های-تجدیدپذیر
- Legal text aggregator reproducing instrument 1405/1259/100 dated 1405/01/10: https://hoghogh.ai/circulars/c-ae0cae33
- Iran Renewable Energy Association Telegram discovery post: https://t.me/s/IRREA/4137

**Conflict / caution:** Secondary reproductions surfaced inconsistent values for the ≤200 kW base band (58,540 versus 55,840 IRR/kWh) while other bands were also reported. This discrepancy is not resolved. No number from these reports may be treated as an approved SPARK tariff input. The original signed instrument and any amendments are mandatory.

### 1.2 Industrial renewable obligation / Article 16 lead

A 1405/06/07 Tasnim report states that a renewable electricity tariff was communicated for October 1405 electricity bills for industrial consumers above 1 MW that had not procured the specified renewable share, reporting 118,917 IRR/kWh for that period. This is a period-specific secondary report, not a timeless tariff or complete legal rule. Verify the statute, implementing regulation, exact covered customer classes, compliance percentage, calculation period, procurement alternatives and current circular with official primary sources.

Source: https://www.tasnimnews.ir/fa/news/1405/06/07/3683552/تعرفه-برق-تجدیدپذیر-صنایع-اعلام-شد/amp

### 1.3 Green electricity exchange and switching routes

A 1404/01/10 Tasnim report on guaranteed-purchase rules says an investor with an existing guaranteed-purchase contract could request a one-time amendment during the remaining contract term to offer electricity on the Green Board; if the electricity was not sold, SATBA would act under the applicable amended exchange-trading directive. This is a discovery lead only. Verify the signed 1404 instrument, amended exchange directive, current Green Board rules and contract wording before representing this as a current universal option.

Source: https://tasnimnews.ir/fa/news/1404/01/10/3283263/ضوابط-و-نرخ-خرید-تضمینی-برق-نیروگاه-های-تجدیدپذیر-ابلاغ-شد

### 1.4 Grid code and connection rules

The existing corpus records IETR-1901 as a secondary-source lead. The issuing authority's canonical current copy, revision history, applicability by voltage/capacity/technology and binding status remain unverified. A historical generation-permit document hosted by IRENA states that grid-connection permission alone does not grant electricity-trading rights and discusses licensing for public-grid-connected plants; its date and applicability must be checked before use.

Sources:
- Existing IETR-1901 lead: https://irrena.ir/images/reports/reports-shahrivar-1405-grid-connection.pdf
- Historical Ministry generation regulation copy: https://irrena.ir/images/satba-gov/formula/05.pdf

### 1.5 Market scale / capacity

Search surfaced inconsistent and differently scoped figures (e.g. total renewables, solar-only, commissioned vs connected, rooftop/distributed vs medium/large). These must not be combined. Build a dated capacity series using SATBA/Ministry primary statistics with technology, operational status, grid connection, geography and reporting date fields. Until then, no single national capacity figure is accepted as a verified baseline.

## 2. Evidence disposition

| Topic | Discovery finding | Grade | Status | Product treatment |
|---|---|---|---|---|
| 1405 guaranteed purchase | Ministerial circular 1405/1259/100 appears to exist; secondary rate discrepancy | C | DISCOVERED / CONFLICTED | No tariff seeded |
| Article 16 industrial obligation | Period-specific Oct 1405 charge reported for >1 MW non-compliant industry | C | DISCOVERED | Rule engine placeholder only |
| Green Board switching | 1404 report describes one-time contract amendment path | C | DISCOVERED | Model separate route; no legal assertion |
| IETR-1901 | Current code cited by association report | C | DISCOVERED | No technical threshold seeded |
| Grid generation permit | Historical Ministry text located | B/C pending date/status review | SCREENED lead | Do not use as current rule |
| National capacity | Multiple incompatible scopes/periods | C/D | CONFLICTED | No aggregate KPI accepted |

## 3. Required primary-source acquisition

1. Obtain signed complete circular 1405/1259/100 and every amendment, annex and effective-date notice from Ministry/SATBA.
2. Obtain current consolidated Article 61 law and implementing bylaw from official legislative publication.
3. Obtain Article 16 law and current implementing regulation, including all amendments and current annual compliance values.
4. Obtain current official Green Board market rules, trading/settlement procedure, renewable eligibility and relevant amendment to guaranteed-purchase contract rules from Iran Energy Exchange / competent authorities.
5. Obtain canonical current IETR-1901 and related connection/operation standards from issuing authority, including revision and applicability.
6. Obtain current generation license, grid connection, environmental and land approval workflows and forms from the responsible authorities.
7. Obtain dated SATBA/Ministry capacity and generation series with definitions and methodology.

## 4. Product implications

- Tariffs and obligations must be represented as versioned rules with effective intervals, capacity/customer scope, geography, contract model and primary-source reference.
- The financial engine must refuse to apply a tariff record that is unverified, out of date, outside scope or conflicted unless a user explicitly creates a clearly labeled scenario assumption.
- A commercial route comparison must keep guaranteed purchase, exchange sales, bilateral contracts and self-consumption separate.
- Grid proximity, a connection application, a connection permission and an electricity-trading license are distinct facts and states.
- The market intelligence layer must preserve series definitions; no mixing total renewable capacity with solar-only capacity or commissioned capacity with planned pipeline.

## 5. Next research actions

Prioritize primary-source retrieval and legal status audit before implementing live legal/tariff rules. In parallel, research market participant interviews, supplier/EPC datasets, financing terms, regional grid data and consulting deliverable expectations. Capture unresolved items as explicit gaps, not fabricated facts.
