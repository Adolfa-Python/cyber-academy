import {topics,findUnit,unitsFor,readingSections,questionsFor} from './tech-content.js';
import {securityAreas} from './security-areas.js';
export const editableTypes={text:'Texto',video:'Videoaula',quiz:'Questões'};
export const baseUnits=()=>securityAreas.flatMap(a=>unitsFor(a.id));
export function documentFromUnit(u){return {id:u.id,type:u.type,topicId:u.topic.id,title:u.title,summary:u.topic.summary||'',sections:readingSections(u),questions:questionsFor(u),videoUrl:u.videoUrl||'',transcript:u.transcript||''};}
export function blankDocument(topicId='rede',type='text'){return {id:null,type,topicId,title:'',summary:'',sections:[{title:'',text:''}],questions:[{prompt:'',options:['','',''],correct:0,explanation:''}],videoUrl:'',transcript:''};}
export function videoSource(value){
 try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return null;
 if(['youtube.com','www.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(u.hostname)){
 const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.pathname.startsWith('/embed/')?u.pathname.split('/')[2]:u.searchParams.get('v');
 return /^[\w-]{11}$/.test(id||'')?{kind:'youtube',url:'https://www.youtube-nocookie.com/embed/'+id}:null;
 }
 if(/\.(mp4|webm)$/i.test(u.pathname)&&!['localhost','127.0.0.1','[::1]'].includes(u.hostname))return {kind:'file',url:u.href};
 }catch{}return null;
}
export function validateDocument(value,publish=false){
 const fail=message=>{throw Object.assign(Error(message),{status:400});};
 if(!value||typeof value!=='object'||!Object.hasOwn(editableTypes,value.type)||!topics.some(t=>t.id===value.topicId))fail('Escolha um curso e um tipo de conteúdo válidos.');
 const str=(v,max,label,required=false)=>{if(typeof v!=='string'||v.length>max||(required&&!v.trim()))fail('Confira '+label+'.');return v.trim();};
 const d={id:value.id||null,type:value.type,topicId:value.topicId,title:str(value.title,160,'o título',true),summary:str(value.summary,600,'o resumo'),sections:[],questions:[],videoUrl:'',transcript:''};
 if(d.type==='text'){
 if(!Array.isArray(value.sections)||value.sections.length>30||(publish&&!value.sections.length))fail('Adicione de 1 a 30 seções de texto.');
 d.sections=value.sections.map(s=>({title:str(s?.title,160,'o título da seção',publish),text:str(s?.text,20000,'o texto da seção',publish)}));
 }
 if(d.type==='quiz'){
 const expected=findUnit(d.id)?.questionCount;if(publish&&expected&&value.questions?.length!==expected)fail('Esta etapa exige exatamente '+expected+' questões.');
 if(!Array.isArray(value.questions)||value.questions.length>10||(publish&&value.questions.length<5))fail('Publique atividades com 5 a 10 questões.');
 d.questions=value.questions.map(q=>{if(!Array.isArray(q?.options)||q.options.length<2||q.options.length>6||!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length)fail('Cada questão precisa de 2 a 6 alternativas e uma resposta correta.');
 const options=q.options.map(o=>str(o,1000,'as alternativas',publish));if(publish&&new Set(options).size!==options.length)fail('Use alternativas diferentes na mesma questão.');
 return {prompt:str(q.prompt,2000,'o enunciado',publish),options,correct:q.correct,explanation:str(q.explanation,5000,'a explicação da resposta',publish)};});
 }
 if(d.type==='video'){d.videoUrl=str(value.videoUrl,2000,'o endereço do vídeo');d.transcript=str(value.transcript,60000,'a transcrição',publish);if((publish||d.videoUrl)&&!videoSource(d.videoUrl))fail('Use um link HTTPS do YouTube ou de um arquivo MP4/WebM.');}
 if(JSON.stringify(d).length>250000)fail('Divida este conteúdo em aulas menores (limite de 250 mil caracteres).');return d;
}
export function unitFromDocument(d,version){const t=topics.find(t=>t.id===d.topicId);return {...(findUnit(d.id)||{}),sections:d.sections||[],questions:d.questions||[],id:d.id,type:d.type,title:d.title,area:t.area,level:'junior',status:'published',contentVersion:version,managed:true,videoUrl:d.videoUrl,transcript:d.transcript,topic:{...t,summary:d.summary,sections:d.sections||[],questions:d.questions||[]}};}
export function publicUnit(u){const clean=structuredClone(u);if(clean.topic?.questions)clean.topic.questions=clean.topic.questions.map(({prompt,options})=>({prompt,options}));if(clean.questions)clean.questions=clean.questions.map(({prompt,options})=>({prompt,options}));return clean;}
export function seedRecord(id){const u=findUnit(id);return u&&editableTypes[u.type]?{id,revision:0,publishedRevision:0,draft:documentFromUnit(u),published:u.status==='published'?documentFromUnit(u):null,publishedAt:null,updated:null}:null;}
