# GTFS Accessibility Auditor development plan

Help a transit agency prioritize fixes by rider impact. Keep missing evidence distinct from confirmed inaccessibility.

**Design reference** · [MobilityData GTFS Validator](https://gtfs-validator.mobilitydata.org/rules.html)

These are proposed milestones. Each stage includes a check that demonstrates the result.

## Next · Station evidence

Trace an entrance-to-platform path and link every finding to the original feed rows.

**Acceptance check** · Cover a broken elevator link, missing pathway data and a fully connected station with separate outcomes.

## Then · Feed changes

Compare two schedules by stable stop and route identifiers and export newly introduced gaps.

**Acceptance check** · Reordering CSV rows must produce no change. A removed connection must identify the affected platform in HTML and JSON.

[Back to the README](README.md)
