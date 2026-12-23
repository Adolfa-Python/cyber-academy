import {practicalUnits} from './practical-content.js';
export const isRequiredLesson=unit=>['text','quiz'].includes(unit.type);
export function learningProgress(units,completed=[]){
 const required=units.filter(isRequiredLesson);
 const available=required.filter(u=>(u.status||'published')==='published');
 const done=new Set(completed),count=available.filter(u=>done.has(u.id)).length;
 return {total:required.length,available:available.length,pending:required.length-available.length,completed:count,finished:required.length>0&&count===required.length};
}

export function lessonObjective(unit){
 if(!unit.step)return null;
 const topic=unit.topic.title;
 const objectives={
  1:`Reconhecer o contexto e os principais desafios de ${topic}.`,
  2:`Explicar o que é ${topic}, sua finalidade e seu funcionamento básico.`,
  3:`Verificar sua compreensão dos conceitos fundamentais de ${topic} em 5 questões.`,
  4:`Observar como os conceitos de ${topic} se aplicam a uma situação prática.`,
  5:`Comparar os tipos, as características e as limitações de ${topic}.`,
  6:`Relacionar ${topic} a situações de trabalho e justificar escolhas seguras.`,
  7:`Analisar situações e aplicar os conhecimentos dos dois módulos em 10 questões.`
 };
 if(unit.topic.id==='rede')Object.assign(objectives,{
  5:'Diferenciar firewall, segmentação, VPN e IDS; analisar regras e reconhecer seus limites.',
  6:'Definir os fluxos de uma clínica fictícia e testar o que deve ser permitido ou bloqueado.',
  7:'Tomar decisões sobre regras, acessos remotos e alertas em 10 situações de rede.'
 });
 if(unit.extension){
  if(unit.type==='quiz')return `Revisar ${topic} em ${unit.questionCount} questões relacionadas às leituras do módulo ${unit.module}.`;
  return `${unit.title}: ampliar o estudo de ${topic} no módulo ${unit.module}.`;
 }
 return objectives[unit.contentStep||unit.step];
}

// Existing workshops only. Their plan checks still run on the destination page.
export const relatedLabs=practicalUnits.reduce((index,lab)=>{
 (index[lab.topicId]??=[]).push(lab.id);
 return index;
},{});
