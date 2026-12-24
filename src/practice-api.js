import {passedFinal} from './final-exams.js';
import {validAnswer,gradeQuestion} from './question-formats.js';
import {validatePractical,evaluatePractical} from './practical-content.js';
import {validEnrollment,hasArea,findUnit,questionsFor,isAvailable} from './tech-content.js';
import catalog from './practice-catalog.json' with {type:'json'};
const KEY='cyber-academy-render-demo-v1';
const uid=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const safe=q=>{const {correct,explanation,scam,...rest}=q;return rest;};
const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const fail=(status,error,field)=>{throw Object.assign(Error(error),{status,field});};
export function createPractice(storage,{abandonActive=true,resolveUnit=findUnit}={}){
 const initial=()=>({role:null,rounds:[],seen:{},classes:[{id:'practice-class',name:'3º DS — Turma de demonstração',code:'DSA26B',students:0}],membership:null,comments:[]});
 let knownRaw=storage.getItem(KEY);
 let state=JSON.parse(knownRaw||'null')||initial();
 state.generation??=uid();
 for(const r of state.rounds)if(abandonActive&&r.status==='active')r.status='abandoned';
 const user=()=>state.role?{id:'practice-'+state.role,name:state.role==='teacher'?'Professor de demonstração':state.role==='technologist'?'Conta de prática':'Aluno de prática',email:'demonstracao@escola.example',...state.profiles?.[state.role],role:state.role,...(state.role==='technologist'?{enrollment:state.techEnrollment||null}:{})}:null;
 const view=r=>({...r,questions:undefined,review:undefined,current:r.status==='active'&&r.index<r.total?safe(r.questions[r.index]):null});
 const progress=()=>{
  let previous=true;
  const modules=catalog.modules.map(m=>{let prior=true;const available=previous;
   const levels=m.levels.map(l=>{const attempts=state.rounds.filter(r=>r.module===m.id&&r.level===l.number&&r.status==='completed');const passed=attempts.some(r=>r.passed),unlocked=available&&prior;prior=passed;
    return {...l,passed,unlocked:passed||unlocked,attempts:attempts.length,best:attempts.length?Math.max(...attempts.map(r=>r.percentage)):null,poolSize:30,remaining:catalog.pools[m.id][l.number-1].filter(q=>!(state.seen[m.id+':'+l.number]||[]).includes(q.id)).length};});
   const completed=levels.slice(0,6).every(l=>l.passed);previous=completed;return {...m,levels,available,completed,mainCompleted:levels.slice(0,6).filter(l=>l.passed).length,optionalCompleted:levels.slice(6).filter(l=>l.passed).length};
  });
  const active=state.rounds.find(r=>r.status==='active');
  return {modules,totalMain:modules.reduce((s,m)=>s+m.mainCompleted,0),totalModules:modules.filter(m=>m.completed).length,totalOptional:modules.reduce((s,m)=>s+m.optionalCompleted,0),rounds:state.rounds.filter(r=>r.status==='completed').map(r=>({...r,questions:undefined})),activeRound:active?{id:active.id,module:active.module,level:active.level}:null,class:state.membership};
 };
 function route(path,body,post){
  if(path.startsWith('/campus'))fail(403,'Mapa Campus indisponível.');
  if(path==='/session/start'&&post)return {ok:true};
  if(path==='/account/export')return {version:1,data:state};
  if(path==='/session')return {user:user(),csrf:'practice',recoveryAvailable:false};
  if(path==='/profiles')return {profiles:Object.entries(state.profiles||{}).map(([role,p])=>({role,name:p.name,nickname:p.nickname}))};
  if(path==='/register'&&post){
   const role=body.role,name=String(body.name||'').trim().replace(/\s+/g,' '),email=String(body.email||'').trim().toLowerCase(),nickname=String(body.nickname||'').trim(),school=String(body.school||'').trim();
   if(!['student','teacher','technologist'].includes(role))fail(400,'Escolha aluno, professor ou tecnólogo.','role');
   if(name.length>100||name.split(' ').length<2||!name.split(' ').every(n=>/\p{L}/u.test(n)))fail(400,'Informe seu nome completo.','name');
   if(email.length>254||!/^[-a-z0-9.!#$%&'*+\/=?^_`{|}~]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email))fail(400,'Informe um e-mail válido.','email');
   if(role==='student'&&!['gmail.com','aluno.ce.gov.br'].includes(email.split('@')[1]))fail(400,'Use um e-mail @gmail.com ou @aluno.ce.gov.br.','email');
   if(role==='student'&&(nickname.length<2||nickname.length>30))fail(400,'Use um apelido de 2 a 30 caracteres.','nickname');
   if(role==='teacher'&&(school.length<2||school.length>120))fail(400,'Informe a escola (2 a 120 caracteres).','school');
   if(state.profiles?.[role])fail(409,'Já existe um cadastro deste perfil neste navegador. Use Entrar.');
   if(role==='technologist'){if(!validEnrollment(body.enrollment))fail(400,'Escolha um plano e, no Júnior, uma área.');state.techEnrollment={plan:body.enrollment.plan,area:body.enrollment.plan==='junior'?body.enrollment.area:null};}
   state.profiles??={};state.profiles[role]={name,email,...(role==='student'?{nickname}:role==='teacher'?{school}:{})};state.role=role;return {user:user(),csrf:'practice'};
  }
  if(path==='/catalog')return {modules:catalog.modules,items:606};
  if(path==='/login'&&post){if(!['student','teacher','technologist'].includes(body.role))fail(400,'Escolha um perfil.');state.role=body.role;return {user:user(),csrf:'practice'};}
  if(path==='/logout'&&post){state.role=null;return {ok:true};}
  if(!user())fail(401,'Entre no modo prática para continuar.');
  if(path==='/account/delete'&&post){if(body.confirmation!=='EXCLUIR')fail(400,'Digite EXCLUIR para confirmar.','confirmation');return {ok:true,deleted:true};}
  if(path.startsWith('/tech/')){
   if(state.role!=='technologist')fail(403,'Entre como tecnólogo para acessar esta área.');
   if(path==='/tech/enrollment'&&post){if(!validEnrollment(body))fail(400,'Escolha um plano válido e uma área para o Júnior.');state.techEnrollment={plan:body.plan,area:body.plan==='junior'?body.area:null};return {user:user(),csrf:'practice'};}
   if(path==='/tech/progress'&&!post)return {enrollment:state.techEnrollment||null,...(state.techProgress||{completed:[],notes:{},attempts:{}})};
   const unit=resolveUnit(body.unit);if(!unit)fail(404,'Conteúdo não encontrado.');
   if(!hasArea(state.techEnrollment,unit.area)||((unit.type==='lab'||unit.senior)&&state.techEnrollment.plan!=='senior'))fail(403,'Este conteúdo não está incluído no plano selecionado.');
   state.techProgress??={completed:[],notes:{},attempts:{}};const p=state.techProgress;
   if(['/tech/practical/draft','/tech/practical/submit'].includes(path)&&post){
    if(unit.type!=='practical'||!validatePractical(unit.kind,body.value))fail(400,'Rascunho inválido. Confira os campos da oficina.');
    p.drafts??={};
    if(path.endsWith('/draft')){p.drafts[unit.id]={value:body.value,saved:Date.now()};return {ok:true};}
    const result=evaluatePractical(unit,body.value);
    p.attempts[unit.id]={...result,value:body.value,count:(p.attempts[unit.id]?.count||0)+1,submitted:Date.now()};
    delete p.drafts[unit.id];if(result.passed)p.completed=[...new Set([...p.completed,unit.id])];return result;
   }
   if(path==='/tech/favorite'&&post){if(!isAvailable(unit))fail(409,'Conteúdo em preparação.');if(typeof body.favorite!=='boolean')fail(400,'Escolha um estado válido.');p.favorites=[...new Set((p.favorites||[]).filter(id=>id!==unit.id).concat(body.favorite?[unit.id]:[]))];return {favorites:p.favorites};}
   if(path==='/tech/notes'&&post){if(typeof body.text!=='string'||body.text.length>4000)fail(400,'Use até 4.000 caracteres.');p.notes[unit.id]=body.text;return {ok:true};}
   if(path==='/tech/resume'&&post){if(!isAvailable(unit))fail(409,'Este conteúdo ainda não está disponível.');p.started??={};p.started[unit.id]??=Date.now();p.resume={unit:unit.id,area:unit.area,updated:Date.now()};return {ok:true};}
   if(path==='/tech/complete'&&post){if(!isAvailable(unit))fail(409,'Videoaula ainda não adicionada.');if(['quiz','lab','practical'].includes(unit.type))fail(400,'Responda à atividade para concluir.');p.completed=[...new Set([...p.completed,unit.id])];return {completed:p.completed};}
   if(path==='/tech/activity/draft'&&post){
    if(!['quiz','lab'].includes(unit.type)||!isAvailable(unit))fail(400,'Atividade indisponível.');
    if(body.contentVersion!==unit.contentVersion)fail(409,'Esta atividade foi atualizada. Reabra a página para continuar.');
    const qs=questionsFor(unit);if(!Array.isArray(body.answers)||body.answers.length!==qs.length||body.answers.some((a,i)=>!validAnswer(qs[i],a,true)))fail(400,'Rascunho inválido. Confira as respostas.');
    p.activityDrafts??={};p.activityDrafts[unit.id]={answers:body.answers,contentVersion:unit.contentVersion,saved:Date.now()};return {ok:true};
   }
   if(path==='/tech/answer'&&post){if(!isAvailable(unit))fail(409,'Este conteúdo ainda não está disponível.');if((unit.managed||body.contentVersion!==undefined)&&body.contentVersion!==unit.contentVersion)fail(409,'Esta atividade foi atualizada. Recarregue a página para responder à versão atual.');const questions=questionsFor(unit);if(!questions.length||!Array.isArray(body.answers)||body.answers.length!==questions.length||body.answers.some((a,i)=>!validAnswer(questions[i],a)))fail(400,'Responda a todas as questões.');const review=questions.map((q,i)=>gradeQuestion(q,body.answers[i]));const score=review.filter(r=>r.correct).length,result={score,total:questions.length,passed:unit.finalExam?passedFinal({score,total:questions.length}):score===questions.length,review};if(p.activityDrafts)delete p.activityDrafts[unit.id];p.attemptHistory??={};const history=p.attemptHistory[unit.id]??=[];if(!history.length&&p.attempts[unit.id])history.push({...p.attempts[unit.id],legacy:true});history.push({...result,answers:body.answers,contentVersion:unit.contentVersion,submitted:Date.now()});p.attempts[unit.id]={...result,answers:body.answers,count:(p.attempts[unit.id]?.count||0)+1,contentVersion:unit.contentVersion};if(result.passed)p.completed=[...new Set([...p.completed,unit.id])];return result;}
   fail(404,'Ação de estudo não encontrada.');
  }
  if(state.role==='technologist' && path!=='/progress' && path!=='/rounds' && !path.startsWith('/rounds/') && !path.startsWith('/review/'))fail(403,'Esta ação não está disponível para sua conta de estudos.');
  if(path==='/progress')return progress();
  if(path==='/classes'){
   if(state.role!=='teacher')fail(403,'Abra a área do professor para esta ação.');
   if(post){const name=String(body.name||'').trim();if(!name||name.length>100)fail(400,'Informe um nome de até 100 caracteres.','name');const c={id:uid(),name,code:uid().slice(0,6).toUpperCase(),students:0};state.classes.push(c);return c;}
   return {classes:state.classes.map(c=>({...c,students:state.membership?.class===c.id?1:0}))};
  }
  if(path.startsWith('/classes/')){const c=state.classes.find(c=>c.id===path.split('/')[2]);if(!c)fail(404,'Turma não encontrada.');return {class:c,members:state.membership?.class===c.id?[{...state.membership,name:state.profiles?.student?.name||'Aluno de prática',totalModules:progress().totalModules,totalMain:progress().totalMain,current:progress().modules.find(m=>!m.completed)}]:[]};}
  if(path==='/my-class')return {membership:state.membership,comments:state.comments};
  if(path==='/my-class/join'&&post){const c=state.classes.find(c=>c.code===String(body.code||'').trim().toUpperCase());if(!c)fail(404,'Código não encontrado neste navegador. Use DSA26B para a turma demonstrativa.','code');state.membership={id:uid(),class:c.id,student:'practice-student',name:c.name,code:c.code,teacher:'practice-teacher',teacher_name:'Professor de demonstração',joined:Date.now(),left_at:null};state.comments=[];return {ok:true};}
  if(path==='/my-class/leave'&&post){state.membership=null;state.comments=[];return {ok:true};}
  if(path.startsWith('/members/')){if(!state.membership||path.split('/')[2]!==state.membership.id)fail(404,'Participação não encontrada.');if(path.endsWith('/comments')&&post){const text=String(body.body||'').trim();if(!text||text.length>2000)fail(400,'Escreva uma mensagem de até 2.000 caracteres.');if(!state.comments.some(c=>c.id===body.requestId))state.comments.push({id:body.requestId||uid(),name:user().name,role:state.role,body:text,created:Date.now()});return {comments:state.comments};}return {membership:state.membership,student:{id:'practice-student',name:state.profiles?.student?.name||'Aluno de prática'},progress:progress(),comments:state.comments};}
  if(path==='/rounds'&&post){
   if(!['student','technologist'].includes(state.role))fail(403,'Entre em uma conta de estudos para praticar.');
   const level=Number(body.level),m=progress().modules.find(m=>m.id===body.module),l=m?.levels.find(l=>l.number===level);if(!l?.unlocked)fail(403,'Conclua o nível anterior.');
   if(state.rounds.some(r=>r.status==='active'))fail(409,'Encerre a rodada anterior antes de começar.');
   const pool=catalog.pools[m.id][level-1],seen=state.seen[m.id+':'+level]||[],fresh=pool.filter(q=>!seen.includes(q.id));if(!fresh.length&&!body.reviewConfirmed)fail(409,'Revise as situações antes da nova tentativa.');
   const questions=shuffle(fresh.length?fresh:pool).slice(0,10),r={id:uid(),module:m.id,level,questions,total:questions.length,index:0,correct:0,percentage:0,passed:false,status:'active',mode:fresh.length?'unseen':'review',started:Date.now(),finished:null,review:[]};state.rounds.unshift(r);return view(r);
  }
  if(path.startsWith('/rounds/')){
   const [, ,id,action]=path.split('/'),r=state.rounds.find(r=>r.id===id);if(!r)fail(404,'Rodada não encontrada.');
   if(action==='abandon'&&post){if(r.status==='active')r.status='abandoned';return {ok:true};}
   if(action==='answer'&&post){
    const previous=r.review.find(x=>x.question.id===body.question);if(previous)return {feedback:{questionId:previous.question.id,question:safe(previous.question),choice:previous.answer.choice,correct:!!previous.answer.correct,correctChoice:previous.question.correct,explanation:previous.question.explanation},state:view(r)};
    if(r.status!=='active')fail(409,'Esta rodada já foi encerrada.');const q=r.questions[r.index];if(q.id!==body.question||!q.choices.some(c=>c.id===body.choice))fail(400,'Resposta inválida para esta situação.');
    const correct=body.choice===q.correct;r.review.push({question:q,answer:{choice:body.choice,correct:Number(correct)}});r.correct+=Number(correct);r.index++;r.percentage=Math.round(100*r.correct/r.total);
    const key=r.module+':'+r.level;state.seen[key]=[...new Set([...(state.seen[key]||[]),q.id])];
    if(r.index===r.total){r.status='completed';r.finished=Date.now();r.passed=r.correct/r.total>=.8;}
    return {feedback:{questionId:q.id,question:safe(q),choice:body.choice,correct,correctChoice:q.correct,explanation:q.explanation},state:view(r)};
   }
   return action==='result'?{...r,questions:undefined}:view(r);
  }
  if(path.startsWith('/review/')){const [, ,module,number]=path.split('/'),level=Number(number),pool=catalog.pools[module]?.[level-1];if(!pool)fail(404,'Nível não encontrado.');return {module,level,review:pool.filter(q=>(state.seen[module+':'+level]||[]).includes(q.id)).map(q=>({question:q,answer:null}))};}
  fail(404,'Esta função não está disponível no modo prática.');
 }
 return async(path,body,post=false)=>{
  // Prevent stale tabs from restoring an excluded profile.
  const stored=storage.getItem(KEY);
  if(stored!==knownRaw){state=JSON.parse(stored||'null')||{...initial(),generation:uid()};knownRaw=stored;
   if(post)return new Response(JSON.stringify({error:stored?'Os dados mudaram em outra aba. Recarregue antes de continuar.':'Este perfil foi excluído em outra aba. Entre novamente para recomeçar.'}),{status:stored?409:401,headers:{'Content-Type':'application/json'}});
  }
  const before=JSON.stringify(state);
  try {
   const result=route(path,body||{},post);
   if(post&&path==='/account/delete'){
    const campusKey='cyber-campus-practice-v1',oldCampus=storage.getItem(campusKey);
    try{storage.removeItem(KEY);storage.removeItem(campusKey);if(storage.getItem(KEY)!==null||storage.getItem(campusKey)!==null)throw Error('Incomplete removal');}
    catch(error){
     try{if(knownRaw!==null)storage.setItem(KEY,knownRaw);if(oldCampus!==null)storage.setItem(campusKey,oldCampus);}catch{fail(507,'A exclusão não foi concluída. Alguns dados podem ter sido removidos. Recarregue e tente novamente.');}
     fail(507,'Não foi possível excluir os dados. Seu perfil foi preservado. Verifique as permissões do navegador e tente novamente.');
    }
    state={...initial(),generation:uid()};knownRaw=null;
   }else if(post){const next=JSON.stringify(state);storage.setItem(KEY,next);knownRaw=next;}
   return new Response(JSON.stringify(result),{headers:{'Content-Type':'application/json'}});
  }
  catch(error){state=JSON.parse(before);return new Response(JSON.stringify({error:error.status?error.message:'Não foi possível salvar neste navegador. Verifique o espaço disponível e as permissões de armazenamento.',field:error.field}),{status:error.status||507,headers:{'Content-Type':'application/json'}});}
 };
}
