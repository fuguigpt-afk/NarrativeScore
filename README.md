# NarrativeScore

A free, private, two-axis story evaluation tool for novels, screenplays, short mysteries, desktop narratives, AI-generated stories, and multi-agent writing.

## Use

Open the published GitHub Pages site, or serve this folder with `python3 -m http.server 8000` and visit `http://localhost:8000`. Scores stay in your browser's local storage. After the first online visit, the service worker caches the app for offline use. No account, API key, backend, database, telemetry or external asset is required.

Score all 10 required items on each axis. Blank means **unscored**, while 0 means an explicit zero. Both axes score independently out of 100. Default LOCK-submission thresholds are 90/90 and are configurable. Any veto or unscored item blocks automatic PASS. **PASS means eligible for human LOCK review; it is never formal approval.** S=95–100, A=90–94, B=80–89, C=70–79, D=60–69, F=0–59. The weights and thresholds are **v1.0 suggested standards, not calibrated against real audience data**.

Export JSON for round-trip import; CSV and Markdown are reading and sharing formats. Reports may contain story details, so inspect them before sharing.

## Skills

Install each directory under `skills/` into the target agent's skills directory. Each skill's `SKILL.md` points to the canonical rubric in `rubrics/`, a workflow, veto rules, input/output rules, the shared `evaluation.schema.json`, and an example report. Keep the repository folder layout together so relative links resolve. See [Skill guide](docs/skills.md).

## Development

`node --test tests/*.test.mjs` runs tests without installing packages. The site uses native HTML, CSS and JavaScript modules. [Chinese README](README.zh-CN.md).

## Privacy and license

No score is sent by the app. Browser local storage persists until cleared. The MIT license covers source code and documentation. All examples are fictional.
