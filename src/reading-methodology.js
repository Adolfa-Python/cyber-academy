// Author guidance is separate from the learner's presentation.
export const readingPurposes={
 2:'Introduzir os conceitos, sua finalidade e contexto, com exemplos iniciais.',
 5:'Diferenciar componentes, mecanismos e critérios; complementar a primeira leitura.',
 8:'Relacionar conceitos, esclarecer dúvidas e corrigir interpretações equivocadas.',
 11:'Aprofundar mecanismos, métodos, ferramentas, riscos e limitações.',
 12:'Conectar a teoria a casos profissionais, problemas e possíveis soluções.',
 15:'Comparar estratégias e justificar decisões a partir de riscos e critérios.',
 18:'Verificar resultados, identificar falhas e planejar melhorias e manutenção.'
};
export function presentReading(unit,sections){
 return sections.filter(s=>s.text?.trim());
}
export function estimatedMinutes(unit){if(unit.type!=='text')return null;const words=(unit.sections||[]).map(s=>s.text||'').join(' ').trim().split(/\s+/).length;return Math.max(1,Math.ceil(words/180));}
export function lessonState(unit,data){if(unit.status!=='published'||unit.type==='video'&&!unit.videoUrl)return 'Em preparação';if(data.completed?.includes(unit.id))return 'Concluído';if(data.started?.[unit.id]||data.resume?.unit===unit.id||data.activityDrafts?.[unit.id]||data.attempts?.[unit.id])return 'Em andamento';return 'Não iniciado';}
