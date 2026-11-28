import test from 'node:test';
import assert from 'node:assert/strict';
import {createPractice} from '../src/practice-api.js';
import catalog from '../src/practice-catalog.json' with {type:'json'};
const storage=()=>{const values=new Map();return {getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)};};
const call=async(api,path,body)=>{const r=await api(path,body,body!==undefined);return {status:r.status,data:await r.json()};};
test('prática: acesso, rodada, desbloqueio e persistência',async()=>{
 const store=storage(),api=createPractice(store);assert.equal((await call(api,'/session')).data.user,null);
 await call(api,'/login',{role:'student'});const round=(await call(api,'/rounds',{module:'phishing',level:1})).data;
 assert.equal(round.total,10);assert.equal(round.current.correct,undefined);
 for(let i=0;i<10;i++){const current=(await call(api,'/rounds/'+round.id)).data.current;const q=catalog.pools.phishing[0].find(q=>q.id===current.id);const result=await call(api,'/rounds/'+round.id+'/answer',{question:q.id,choice:q.correct});assert.equal(result.status,200);}
 const p=(await call(createPractice(store),'/progress')).data;assert.equal(p.totalMain,1);assert.equal(p.modules[0].levels[1].unlocked,true);assert.equal(p.modules[0].levels[0].remaining,20);
 const next=(await call(api,'/rounds',{module:'phishing',level:1})).data;const past=(await call(api,'/rounds/'+round.id+'/result')).data.review.map(x=>x.question.id);assert.equal(past.includes(next.current.id),false);
});
test('prática: duplicidade de resposta não avança duas vezes e recarga abandona rodada',async()=>{
 const store=storage(),api=createPractice(store);await call(api,'/login',{role:'student'});const r=(await call(api,'/rounds',{module:'phishing',level:1})).data;
 const body={question:r.current.id,choice:'risk'};await call(api,'/rounds/'+r.id+'/answer',body);const repeated=await call(api,'/rounds/'+r.id+'/answer',body);assert.equal(repeated.data.state.index,1);
 const after=(await call(createPractice(store),'/rounds/'+r.id)).data;assert.equal(after.status,'abandoned');
});
test('prática: turma e comentários existem somente no armazenamento fornecido',async()=>{
 const store=storage(),api=createPractice(store);await call(api,'/login',{role:'student'});await call(api,'/my-class/join',{code:'DSA26B'});const membership=(await call(api,'/my-class')).data.membership;
 await call(api,'/login',{role:'teacher'});await call(api,'/members/'+membership.id+'/comments',{body:'Orientação de teste',requestId:'one'});
 await call(api,'/login',{role:'student'});assert.equal((await call(api,'/my-class')).data.comments.length,1);
 const other=createPractice(storage());await call(other,'/login',{role:'student'});assert.equal((await call(other,'/my-class')).data.membership,null);
});
test('prática: falha ao salvar não confirma alteração',async()=>{
 const api=createPractice({getItem:()=>null,setItem:()=>{throw Error('Quota');}});assert.equal((await call(api,'/login',{role:'student'})).status,507);assert.equal((await call(api,'/session')).data.user,null);
});

const fullStorage=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};};
const profileKey='cyber-academy-render-demo-v1',campusKey='cyber-campus-practice-v1';
test('exclusão exige sessão e confirmação exata sem alterar dados',async()=>{
 const store=fullStorage(),api=createPractice(store);store.setItem(campusKey,'campus intacto');assert.equal((await call(api,'/account/delete',{confirmation:'EXCLUIR'})).status,401);
 await call(api,'/login',{role:'student'});const before=store.getItem(profileKey);
 for(const confirmation of ['', 'excluir', 'EXCLUIR '])assert.equal((await call(api,'/account/delete',{confirmation})).status,400);
 assert.equal(store.getItem(profileKey),before);assert.equal(store.getItem(campusKey),'campus intacto');
});
test('ambos os perfis removem somente dados locais da Cyber Academy',async()=>{
 for(const role of ['student','teacher']){
  const store=fullStorage(),api=createPractice(store);await call(api,'/login',{role:'student'});await call(api,'/my-class/join',{code:'DSA26B'});
  const round=(await call(api,'/rounds',{module:'phishing',level:1})).data;await call(api,'/rounds/'+round.id+'/answer',{question:round.current.id,choice:'risk'});
  await call(api,'/login',{role});store.setItem(campusKey,JSON.stringify({state:{mission:'test'},revision:1}));store.setItem('other-site-data','preservado');
  assert.equal((await call(api,'/account/delete',{confirmation:'EXCLUIR'})).status,200);assert.equal(store.getItem(profileKey),null);assert.equal(store.getItem(campusKey),null);assert.equal(store.getItem('other-site-data'),'preservado');assert.equal((await call(api,'/session')).data.user,null);
  const reopened=createPractice(store);await call(reopened,'/login',{role:'student'});const p=(await call(reopened,'/progress')).data;assert.equal(p.totalMain,0);assert.equal(p.rounds.length,0);assert.equal(p.class,null);assert.equal(p.modules[0].levels[0].remaining,30);
 }
});
test('aba antiga não restaura dados após exclusão',async()=>{
 const store=fullStorage(),first=createPractice(store);await call(first,'/login',{role:'student'});const stale=createPractice(store);await call(first,'/account/delete',{confirmation:'EXCLUIR'});
 assert.equal((await call(stale,'/rounds',{module:'phishing',level:1})).status,401);assert.equal(store.getItem(profileKey),null);
 await call(first,'/login',{role:'student'});assert.equal((await call(stale,'/my-class/join',{code:'DSA26B'})).status,409);assert.equal((await call(first,'/progress')).data.class,null);
});
test('falha de exclusão restaura perfil e Campus sem confirmar sucesso',async()=>{
 const store=fullStorage(),remove=store.removeItem,api=createPractice(store);await call(api,'/login',{role:'student'});store.setItem(campusKey,'campus preservado');const before=store.getItem(profileKey);
 store.removeItem=k=>{if(k===campusKey)throw Error('blocked');return remove(k);};assert.equal((await call(api,'/account/delete',{confirmation:'EXCLUIR'})).status,507);assert.equal(store.getItem(profileKey),before);assert.equal(store.getItem(campusKey),'campus preservado');assert.equal((await call(api,'/session')).data.user.role,'student');
});

test('cadastro: domínios exatos, campos por perfil e persistência',async()=>{
 const store=fullStorage(),api=createPractice(store);
 const student={role:'student',name:'Pessoa Teste',nickname:'Teste',email:'teste@gmail.com'};
 for(const email of ['teste@outlook.com','teste@gmail.com.evil.com','teste@aluno.ce.gov.br.evil.com','@gmail.com','a@@gmail.com'])assert.equal((await call(api,'/register',{...student,email})).status,400);
 assert.equal((await call(api,'/register',{...student,name:'Pessoa'})).status,400);
 assert.equal((await call(api,'/register',{...student,nickname:''})).status,400);
 const result=await call(api,'/register',{...student,email:'TESTE@ALUNO.CE.GOV.BR'});assert.equal(result.status,200);assert.equal(result.data.user.email,'teste@aluno.ce.gov.br');assert.equal(result.data.user.nickname,'Teste');
 assert.equal((await call(api,'/register',student)).status,409);
 await call(api,'/logout',{});await call(api,'/login',{role:'student'});assert.equal((await call(api,'/session')).data.user.name,'Pessoa Teste');
 const teacher={role:'teacher',name:'Professor Teste',email:'prof@escola.edu.br',school:'Escola Teste'};
 assert.equal((await call(api,'/register',{...teacher,school:''})).status,400);
 assert.equal((await call(api,'/register',teacher)).data.user.school,'Escola Teste');
 assert.equal((await call(createPractice(store),'/session')).data.user.email,teacher.email);
});
test('cadastro: falha de armazenamento não cria perfil e exclusão apaga cadastros',async()=>{
 const failing=createPractice({getItem:()=>null,setItem:()=>{throw Error('Quota');}});
 const student={role:'student',name:'Pessoa Teste',nickname:'Teste',email:'teste@gmail.com'};
 assert.equal((await call(failing,'/register',student)).status,507);assert.equal((await call(failing,'/session')).data.user,null);
 const store=fullStorage(),api=createPractice(store);await call(api,'/register',student);await call(api,'/account/delete',{confirmation:'EXCLUIR'});assert.equal(store.getItem(profileKey),null);assert.equal((await call(api,'/profiles')).data.profiles.length,0);
});

test('tecnólogo: acesso, cadastro e recarga preservam identidade e dados dos outros perfis',async()=>{
 const store=fullStorage(),api=createPractice(store);
 await call(api,'/register',{role:'student',name:'Aluno Teste',nickname:'Aluno',email:'aluno@gmail.com'});
 await call(api,'/my-class/join',{code:'DSA26B'});
 const membership=(await call(api,'/my-class')).data.membership;
 const demo=await call(api,'/login',{role:'technologist'});
 assert.equal(demo.status,200);assert.equal(demo.data.user.id,'practice-technologist');assert.equal(demo.data.user.role,'technologist');
 for(const [path,body] of [['/classes',undefined],['/my-class/join',{code:'DSA26B'}]]) assert.equal((await call(api,path,body)).status,403);
 const tech={role:'technologist',name:'Tecnólogo Teste',email:'tech@example.com',enrollment:{plan:'pleno'}};
 assert.equal((await call(api,'/register',{...tech,email:'inválido'})).status,400);
 assert.equal((await call(api,'/register',tech)).status,200);
 assert.equal((await call(api,'/register',tech)).status,409);
 const reloaded=createPractice(store);
 assert.equal((await call(reloaded,'/session')).data.user.name,tech.name);
 assert.equal((await call(reloaded,'/session')).data.user.school,undefined);
 await call(reloaded,'/login',{role:'student'});
 assert.deepEqual((await call(reloaded,'/my-class')).data.membership,membership);
 assert.equal((await call(reloaded,'/session')).data.user.nickname,'Aluno');
 await call(reloaded,'/login',{role:'technologist'});
 assert.equal((await call(reloaded,'/account/delete',{confirmation:'EXCLUIR'})).status,200);
 assert.equal((await call(reloaded,'/profiles')).data.profiles.length,0);
});

 test('conta unificada: módulos funcionam sem alterar plano e progresso técnico',async()=>{
 const store=storage(),api=createPractice(store);
 await call(api,'/login',{role:'technologist'});
 await call(api,'/tech/enrollment',{plan:'junior',area:'infraestrutura'});
 await call(api,'/tech/complete',{unit:'rede-text'});
 const round=await call(api,'/rounds',{module:'phishing',level:1});assert.equal(round.status,200);
 for(let i=0;i<10;i++){const current=(await call(api,'/rounds/'+round.data.id)).data.current;const q=catalog.pools.phishing[0].find(q=>q.id===current.id);assert.equal((await call(api,'/rounds/'+round.data.id+'/answer',{question:q.id,choice:q.correct})).status,200);}
 const reloaded=createPractice(store),p=(await call(reloaded,'/progress')).data;
 assert.equal(p.totalMain,1);assert.equal(p.modules[0].levels[1].unlocked,true);
 assert.equal((await call(reloaded,'/rounds/'+round.data.id+'/result')).data.passed,true);
 const account=(await call(reloaded,'/session')).data.user;assert.equal(account.role,'technologist');assert.equal(account.enrollment.plan,'junior');assert.equal(account.enrollment.area,'infraestrutura');
 assert.deepEqual((await call(reloaded,'/tech/progress')).data.completed,['rede-text']);
 assert.equal((await call(reloaded,'/tech/complete',{unit:'iam-text'})).status,403);
 assert.equal((await call(reloaded,'/classes')).status,403);
 });
