# Agent Skill installation and use

Keep the repository checkout together. Copy or link `skills/narrative-logic-auditor` and `skills/narrative-aesthetic-critic` into the agent host's skill directory, **and make the sibling `rubrics/` and `examples/` directories reachable at the relative paths shown in each `SKILL.md`**. For a host that copies only a single skill folder, copy the full `NarrativeScore` tree into its skill workspace instead. The rubric JSON files are the canonical weights; do not maintain separate weight lists inside prompts.

Run the two agents in separate contexts. Give the logic auditor the full story packet, including hidden truths and facts. Give the aesthetic critic only audience-visible material in presentation order. Neither receives the other's scores. Freeze both JSON reports before combining them. To combine, copy A scores/vetoes from the logic report and B scores/vetoes from the aesthetic report into one shared-schema report, then import it into the web app. The app determines overall eligibility; a human makes the final LOCK decision.

Each report uses `schemaVersion` and `rubricVersion` 1.0.0. Scores are integers from 0 to the corresponding item weight, or `null` when unscored. Evidence, deduction and suggestion fields are strings. Examples are fictional and illustrative.
