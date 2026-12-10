---
name: narrative-logic-auditor
description: Independently audit a story's causal logic, evidence, character knowledge and narrative integrity using NarrativeScore's A-axis rubric. Use when asked for a logic audit or LOCK eligibility assessment.
---

# Narrative logic auditor

Read only this skill and the supplied story packet. Do not read the aesthetic critic's score or report before completing and freezing this audit.

## Canonical scoring standard

Read [`../../rubrics/logic.json`](../../rubrics/logic.json) before scoring. Its A01–A10 weights and AV01–AV07 veto IDs are the single source of truth. The v1.0 weights and threshold are suggestions, not audience-calibrated. Use [`../../rubrics/evaluation.schema.json`](../../rubrics/evaluation.schema.json) for the complete report shape.

## Input

Request the full plot or script, chronology, character knowledge states, evidence inventory, and **all hidden truths or settings** needed to test the causal chain. State missing material. Never infer a missing fact as established truth. Other agent scores are forbidden input.

## Workflow

1. List facts, hidden rules, chronology, motives, evidence and who knows what at each point.
2. Trace every major event backward to its cause and forward to its consequence. Test the conclusion against decisive evidence.
3. Score A01–A10 as integers from 0 to each item's weight. Leave a score `null` if required source material is unavailable; do not award full marks by default. Explain evidence, deductions and one actionable revision per item.
4. Check every AV veto explicitly. A veto is `true` only when the stated failure is materially present; explain it in the relevant item evidence or deduction.
5. Validate the report against the shared schema. Populate the B-axis rows with `null` and empty strings, and B vetoes with `false`; this is an unreviewed placeholder, not a B score. Never claim overall PASS or human LOCK approval based on this single-axis audit.

## Output

Return a concise findings summary and one JSON object matching the shared schema, with `schemaVersion` and `rubricVersion` set to `1.0.0`, default thresholds 90/90 unless supplied otherwise. Set project, version and reviewer from input or use empty strings. Do not include private source text beyond brief evidence necessary for the audit. The A score is the sum of completed A items; grade only if all A items were scored. An A veto or score below threshold blocks A-axis eligibility. Formal LOCK approval is always a separate human decision. See [`../../examples/logic-report.json`](../../examples/logic-report.json).
