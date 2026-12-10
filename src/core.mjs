export const VERSION = '1.0.0';
export const AXES = ['logic', 'aesthetic'];
export function grade(score) {
  if (score == null) return null;
  if (score >= 95) return 'S';
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}
export function emptyReport(rubrics) {
  return {schemaVersion: VERSION, rubricVersion: VERSION, project:'', version:'', reviewer:'', thresholds:{logic:90,aesthetic:90}, scores:Object.fromEntries(AXES.map(axis=>[axis,Object.fromEntries(rubrics[axis].items.map(item=>[item.id,{score:null,evidence:'',deduction:'',suggestion:''}]))])), vetoes:Object.fromEntries(AXES.map(axis=>[axis,Object.fromEntries(rubrics[axis].vetoes.map(v=>[v.id,false]))]))};
}
export function validateRubrics(rubrics) {
  for (const axis of AXES) {
    const r = rubrics[axis];
    if (!r || r.id !== axis || r.items.length !== 10 || r.items.reduce((n,x)=>n+x.weight,0)!==100) throw new Error(`Invalid ${axis} rubric`);
    if (new Set(r.items.map(x=>x.id)).size!==10 || r.items.some(x=>!Number.isInteger(x.weight)||x.weight<=0||!x.required)) throw new Error(`Invalid ${axis} items`);
  }
  return rubrics;
}
export function validateReport(report,rubrics) {
  if (!report || report.schemaVersion!==VERSION || report.rubricVersion!==VERSION) throw new Error('Unsupported report version');
  for (const field of ['project','version','reviewer']) if(typeof report[field]!=='string'||report[field].length>500) throw new Error(`Invalid ${field}`);
  for (const axis of AXES) {
    const threshold=report.thresholds?.[axis];
    if (!Number.isInteger(threshold)||threshold<0||threshold>100) throw new Error(`Invalid ${axis} threshold`);
    for (const item of rubrics[axis].items) {
      const row=report.scores?.[axis]?.[item.id];
      if (!row || !(row.score===null || Number.isInteger(row.score)&&row.score>=0&&row.score<=item.weight)) throw new Error(`Invalid ${item.id} score`);
      for (const field of ['evidence','deduction','suggestion']) if(typeof row[field]!=='string'||row[field].length>10000) throw new Error(`Invalid ${item.id} ${field}`);
    }
    for (const v of rubrics[axis].vetoes) if(typeof report.vetoes?.[axis]?.[v.id]!=='boolean') throw new Error(`Invalid ${v.id} veto`);
  }
  return report;
}
export function evaluate(report,rubrics) {
  validateReport(report,rubrics);
  const axes=Object.fromEntries(AXES.map(axis=>{
    const rows=rubrics[axis].items.map(item=>report.scores[axis][item.id]);
    const scored=rows.filter(row=>row.score!==null).length;
    const score=rows.reduce((n,row)=>n+(row.score??0),0);
    const veto=Object.values(report.vetoes[axis]).some(Boolean);
    return [axis,{score,scored,total:rows.length,complete:scored===rows.length,grade:scored===rows.length?grade(score):null,veto,threshold:report.thresholds[axis]}];
  }));
  const eligible=AXES.every(axis=>axes[axis].complete && !axes[axis].veto && axes[axis].score>=axes[axis].threshold);
  return {axes,eligible,decision:eligible?'PASS':'FAIL',approval:'NOT_APPROVED'};
}
export function toCSV(report,rubrics) {
  const q=value=>{const raw=String(value??'');const guarded=/^[=+\-@\t\r]/.test(raw)?`'${raw}`:raw;return '"'+guarded.replaceAll('"','""')+'"';};
  const lines=[['axis','id','name','score','max','evidence','deduction','suggestion'].map(q).join(',')];
  for(const axis of AXES) for(const item of rubrics[axis].items){const r=report.scores[axis][item.id];lines.push([axis,item.id,item.name.en,r.score===null?'':r.score,item.weight,r.evidence,r.deduction,r.suggestion].map(q).join(','));}
  const result=evaluate(report,rubrics);
  for(const [key,value] of [['project',report.project],['version',report.version],['reviewer',report.reviewer],['logic_threshold',report.thresholds.logic],['aesthetic_threshold',report.thresholds.aesthetic],['logic_total',result.axes.logic.score],['aesthetic_total',result.axes.aesthetic.score]]) lines.push(['metadata',key,value].map(q).join(','));
  lines.push(['decision',result.decision,'eligible_for_lock',result.eligible,'approval',result.approval,'project',report.project].map(q).join(','));
  for(const axis of AXES) for(const veto of rubrics[axis].vetoes) lines.push(['veto',veto.id,veto.name.en,report.vetoes[axis][veto.id]].map(q).join(','));
  return '\uFEFF'+lines.join('\r\n')+'\r\n';
}
export function toMarkdown(report,rubrics,lang='zh') {
  const safe=x=>String(x??'').replaceAll('|','\\|').replaceAll('\n','<br>');
  const result=evaluate(report,rubrics);
  const lines=[`# NarrativeScore — ${safe(report.project||'Untitled')}`,'',`- Version: ${safe(report.version)}`,`- Reviewer: ${safe(report.reviewer)}`,`- Rubric: v${VERSION} (suggested; not audience-calibrated)`,`- Decision: **${result.decision}**; human LOCK approval: **NOT APPROVED**`,''];
  for(const axis of AXES){const a=result.axes[axis];lines.push(`## ${rubrics[axis].title[lang]} — ${a.score}/100 · ${a.grade??'Unscored'} · ${a.scored}/${a.total}`,'','| ID | Item | Score | Evidence | Deduction | Suggestion |','|---|---|---:|---|---|---|');for(const item of rubrics[axis].items){const r=report.scores[axis][item.id];lines.push(`| ${item.id} | ${safe(item.name[lang])} | ${r.score===null?'Unscored':`${r.score}/${item.weight}`} | ${safe(r.evidence)} | ${safe(r.deduction)} | ${safe(r.suggestion)} |`);}lines.push('','### Vetoes','');for(const v of rubrics[axis].vetoes)lines.push(`- [${report.vetoes[axis][v.id]?'x':' '}] ${v.id} ${v.name[lang]}`);lines.push('');}
  return lines.join('\n');
}
