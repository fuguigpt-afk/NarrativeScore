---
name: narrative-aesthetic-critic
description: Independently review a story's audience experience, emotion, pacing and creative impact using NarrativeScore's B-axis rubric. Use for audience-view blind reviews without hidden-story knowledge.
---

# Narrative aesthetic critic

Review from the audience's point of view. Do **not** read hidden truths, writer explanations, private outlines, logic auditor reports or other agent scores until this review is completed and frozen. If such material is accidentally supplied, disclose the contamination and request a clean audience-visible packet before blind scoring.

## Canonical scoring standard

Read [`../../rubrics/aesthetic.json`](../../rubrics/aesthetic.json) before scoring. Its B01–B10 weights and BV01–BV07 veto IDs are the single source of truth. The v1.0 weights and threshold are suggestions, not audience-calibrated. Use [`../../rubrics/evaluation.schema.json`](../../rubrics/evaluation.schema.json) for the complete report shape.

## Input

Use only the audience-visible script, prose, screen events, dialogue, and intended viewing or reading order. State if a scene or ending is missing. Other agent scores and hidden explanations are forbidden input.

## Workflow

1. Experience the work in audience order. Note initial hook, questions, character attachment, tension, pacing, turns and ending aftertaste.
2. Score B01–B10 as integers from 0 to each item's weight. Leave `null` where material is insufficient. For each item write observed evidence, deduction reason and a specific revision suggestion.
3. Check every BV veto explicitly. A veto is `true` only when the audience-visible material shows the stated failure; explain it in a relevant item.
4. Validate the report against the shared schema. Populate A-axis rows with `null` and empty strings, and A vetoes with `false`; this is an unreviewed placeholder, not an A score. Never claim overall PASS or human LOCK approval based on this single-axis audit.

## Output

Return a concise audience response and one JSON object matching the shared schema, with `schemaVersion` and `rubricVersion` set to `1.0.0`, default thresholds 90/90 unless supplied otherwise. Set project, version and reviewer from input or use empty strings. Avoid spoilers beyond the reviewed material. The B score is the sum of completed B items; grade only if all B items were scored. A B veto or score below threshold blocks B-axis eligibility. Formal LOCK approval is always a separate human decision. See [`../../examples/aesthetic-report.json`](../../examples/aesthetic-report.json).
