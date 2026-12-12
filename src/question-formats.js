export const questionFormats=['choice','boolean','association','ordering','image','threat','case','decision','simulation'];
export function validAnswer(q,a,partial=false){
 if(a===null)return partial;
 if(['association','ordering','simulation'].includes(q.format))return Array.isArray(a)&&a.length===(q.items||q.steps||[]).length&&a.every((v,i)=>(partial&&v===null)||(Number.isInteger(v)&&v>=0&&v<(q.format==='simulation'?q.steps[i].options.length:(q.options||q.items).length)))&&(q.format!=='ordering'||new Set(a.filter(v=>v!==null)).size===a.filter(v=>v!==null).length);
 return Number.isInteger(a)&&a>=0&&a<q.options.length;
}
export function gradeQuestion(q,a){const correct=Array.isArray(q.correct)?JSON.stringify(q.correct)===JSON.stringify(a):q.correct===a;return {correct,correctChoice:q.correct,explanation:q.explanation};}
export function answerLabel(q,a){if(!Array.isArray(a))return q.options?.[a]||'Resposta não registrada';return a.map((v,i)=>q.format==='simulation'?`${q.steps[i].title}: ${q.steps[i].options[v]}`:q.format==='association'?`${q.items[i]}: ${q.options[v]}`:q.items[v]).join(' • ');}
