export const goals=['Einarbeitungszeit senken','Medienbrüche reduzieren','Projekttransparenz erhöhen'];
export const examples=[
{id:'P1',title:'Geführtes Onboarding',problem:'Zu viele Einführungsschritte',impact:5,confidence:4,effort:2},
{id:'P2',title:'CSV-Import mit Prüfung',problem:'Doppelte Datenerfassung',impact:5,confidence:4,effort:3},
{id:'P3',title:'Status-Dashboard',problem:'Fehlender Überblick',impact:4,confidence:3,effort:2},
{id:'P4',title:'Individuelle Design-Themes',problem:'Zusätzliche Gestaltung',impact:2,confidence:2,effort:3},
{id:'P5',title:'SSO-Integration',problem:'Späterer Enterprise-Bedarf',impact:3,confidence:2,effort:5}];
export const score=x=>x.impact*x.confidence/x.effort;
export const rank=a=>[...a].sort((x,y)=>score(y)-score(x)||x.id.localeCompare(y.id));
export const split=(a,s)=>({yes:rank(a).filter(x=>s.includes(x.id)),no:rank(a).filter(x=>!s.includes(x.id))});
export function report(items,selected,goal){const {yes,no}=split(items,selected);return {type:'synthetic_demo',case:'InnoSoft Solutions – vereinfachtes fiktives Beispiel',goal,method:'Impact × Confidence / Effort, je 1–5, subjektive Annahmen',roadmap:yes.map((x,i)=>({...x,horizon:['Now','Next','Later'][i],score:score(x)})),deferred:no.map(x=>({...x,reason:'Nicht ausgewählt; fachliche Begründung offen'})),validation:{status:'not_tested',results:null}}}