import test from 'node:test';
import assert from 'node:assert/strict';
import {createPractice} from '../src/practice-api.js';
import {topics,labs,hasArea} from '../src/tech-content.js';
const setup=()=>{const m=new Map();const storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};return {storage,api:createPractice(storage)};};
const call=async(api,path,body)=>{const r=await api(path,body,body!==undefined);return {status:r.status,data:await r.json()};};
test('planos: validar cadastro e escolha de área sem afetar aluno/professor',async()=>{
 const {api}=setup();const profile={role:'technologist',name:'Pessoa Teste',email:'p@example.com'};
 for(const enrollment of [undefined,{plan:'x'},{plan:'junior'},{plan:'junior',area:'fake'}])assert.equal((await call(api,'/register',{...profile,enrollment})).status,400);
 const r=await call(api,'/register',{...profile,enrollment:{plan:'junior',area:'gestao'}});assert.equal(r.status,200);assert.equal(r.data.user.enrollment.area,'gestao');
 await call(api,'/login',{role:'student'});assert.equal((await call(api,'/tech/progress')).status,403);assert.equal((await call(api,'/progress')).status,200);
});
test('Júnior: restringir ações e URLs às áreas liberadas, sem bypass de laboratório',async()=>{
 const {api}=setup();await call(api,'/login',{role:'technologist'});
 assert.equal((await call(api,'/tech/complete',{unit:'rede-video'})).status,403);
 await call(api,'/tech/enrollment',{plan:'junior',area:'gestao'});
 assert.equal((await call(api,'/tech/complete',{unit:'rede-video'})).status,403);
 assert.equal((await call(api,'/tech/notes',{unit:'rede-text',text:'teste'})).status,403);
 assert.equal((await call(api,'/tech/answer',{unit:'lab-iam',answers:[1,2,0]})).status,403);
 assert.equal((await call(api,'/tech/complete',{unit:'iam-text'})).status,200);
 assert.equal(hasArea({plan:'junior',area:'gestao'},'infraestrutura'),false);
});
test('Pleno e Sênior: avaliação, laboratórios, notas, recarga e mudança preservam progresso',async()=>{
 const {api,storage}=setup();await call(api,'/login',{role:'technologist'});await call(api,'/tech/enrollment',{plan:'pleno'});
 for(const t of topics){assert.equal((await call(api,'/tech/complete',{unit:t.id+'-text'})).status,200);const r=await call(api,'/tech/answer',{unit:t.id+'-quiz',answers:t.questions.map(q=>q.correct)});assert.equal(r.data.passed,true);}
 assert.equal((await call(api,'/tech/complete',{unit:'iam-quiz'})).status,400);
 assert.equal((await call(api,'/tech/answer',{unit:'iam-quiz',answers:[4]})).status,400);
 assert.equal((await call(api,'/tech/answer',{unit:'lab-iam',answers:[1,2,0]})).status,403);
 await call(api,'/tech/enrollment',{plan:'senior'});
 for(const lab of labs){const bad=await call(api,'/tech/answer',{unit:lab.id,answers:lab.questions.map(q=>(q.correct+1)%3)});assert.equal(bad.data.passed,false);assert.equal(bad.data.review.length,lab.questions.length);const good=await call(api,'/tech/answer',{unit:lab.id,answers:lab.questions.map(q=>q.correct)});assert.equal(good.data.passed,true);}
 await call(api,'/tech/notes',{unit:'rede-video',text:'Anotação persistente'});const reloaded=createPractice(storage);let p=(await call(reloaded,'/tech/progress')).data;assert.equal(p.notes['rede-video'],'Anotação persistente');assert.equal(p.completed.length,25);
 await call(reloaded,'/tech/enrollment',{plan:'junior',area:'gestao'});p=(await call(reloaded,'/tech/progress')).data;assert.equal(p.completed.length,25);assert.equal((await call(reloaded,'/tech/complete',{unit:'rede-text'})).status,403);
 await call(reloaded,'/account/delete',{confirmation:'EXCLUIR'});assert.equal(storage.getItem('cyber-academy-render-demo-v1'),null);
});

test('vídeos inativos não concedem progresso; retomada válida persiste e histórico antigo permanece',async()=>{
 const {api,storage}=setup();await call(api,'/login',{role:'technologist'});await call(api,'/tech/enrollment',{plan:'pleno'});
 for(const t of topics)assert.equal((await call(api,'/tech/complete',{unit:t.id+'-video'})).status,409);
 assert.equal((await call(api,'/tech/resume',{unit:'rede-video'})).status,409);
 await call(api,'/tech/resume',{unit:'rede-text'});assert.equal((await call(createPractice(storage),'/tech/progress')).data.resume.unit,'rede-text');
 const old=JSON.parse(storage.getItem('cyber-academy-render-demo-v1'));old.techProgress.completed.push('rede-video');storage.setItem('cyber-academy-render-demo-v1',JSON.stringify(old));
 assert.ok((await call(createPractice(storage),'/tech/progress')).data.completed.includes('rede-video'));
});
