import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(`../${p}`,import.meta.url),'utf8');
test('skill instructions cite canonical rubric and schema',()=>{for(const skill of ['narrative-logic-auditor','narrative-aesthetic-critic']){const md=read(`skills/${skill}/SKILL.md`);assert.match(md,/\.\.\/\.\.\/rubrics\/(logic|aesthetic)\.json/);assert.match(md,/evaluation\.schema\.json/);assert.match(md,/independen|独立|other agent|logic auditor/);}});
test('app contains no third party runtime URL or telemetry API',()=>{for(const path of ['index.html','src/app.mjs','src/core.mjs','sw.js']){const data=read(path);assert.doesNotMatch(data,/https?:\/\/(?!www\.w3\.org)/);assert.doesNotMatch(data,/sendBeacon|XMLHttpRequest|gtag\(/);}});
