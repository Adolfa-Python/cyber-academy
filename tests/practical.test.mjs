import test from 'node:test';
import assert from 'node:assert/strict';
import {practicalFor,initialPractical,evaluatePractical,simulateTraffic} from '../src/practical-content.js';
import {createPractice} from '../src/practice-api.js';
const goodNetwork={rules:[{from:'visitantes',to:'internet',service:'https',action:'allow'},{from:'recepcao',to:'prontuarios',service:'https',action:'allow'},{from:'internet',to:'portal',service:'https',action:'allow'}]};
const goodEmail={messages:{urgente:{inspected:['sender','link','request','visual'],flags:['sender','link','request'],verdict:'suspect',action:'report'},rotina:{inspected:['sender','link','request'],flags:[],verdict:'routine',action:'portal'}}};
const goodSoc={opened:['login','privilege','export','owner','backup'],evidence:['login','privilege','export','owner'],accountPriority:'high',backupPriority:'close',steps:['preserve','contain','investigate','recover']};
const goodIam={people:{lara:{active:true,permissions:['reports'],duration:'permanent',revoke:false},rui:{active:true,permissions:['support'],duration:'7days',revoke:false},caio:{active:false,permissions:[],duration:'permanent',revoke:true}}};
const good={email:goodEmail,network:goodNetwork,soc:goodSoc,iam:goodIam};
const clone=v=>structuredClone(v);
const call=async(api,path,body)=>{const r=await api(path,body,body!==undefined);return {status:r.status,data:await r.json()};};
const setup=()=>{const m=new Map();const storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};return {storage,api:createPractice(storage)};};
test('oficinas: avaliações aceitam soluções corretas e detectam o cenário inicial incorreto',()=>{
 for(const [id,kind] of [['oficina-email','email'],['oficina-rede','network'],['oficina-soc','soc'],['oficina-iam','iam']]){const u=practicalFor(id);assert.equal(evaluatePractical(u,good[kind]).passed,true);assert.equal(evaluatePractical(u,initialPractical(kind)).passed,false);}
});
test('firewall: primeira correspondência, bloqueio implícito e regras amplas',()=>{
 const u=practicalFor('oficina-rede');assert.equal(simulateTraffic([]).every(t=>!t.allowed),true);assert.equal(evaluatePractical(u,{rules:[]}).score,5);
 const deny={from:'any',to:'any',service:'any',action:'deny'};
 assert.equal(evaluatePractical(u,{rules:[...goodNetwork.rules,deny]}).passed,true);
 assert.equal(evaluatePractical(u,{rules:[deny,...goodNetwork.rules]}).passed,false);
 const broad=clone(goodNetwork);broad.rules.push({from:'prontuarios',to:'any',service:'any',action:'allow'});assert.equal(evaluatePractical(u,broad).passed,false);
});
test('e-mail: exige inspeção, indícios precisos e ação segura, inclusive na mensagem rotineira',()=>{
 const u=practicalFor('oficina-email'),bad=clone(goodEmail);bad.messages.urgente.flags.push('visual');assert.equal(evaluatePractical(u,bad).passed,false);
 const notInspected=clone(goodEmail);notInspected.messages.rotina.inspected=[];assert.equal(evaluatePractical(u,notInspected).passed,false);
 const unsafe=clone(goodEmail);unsafe.messages.urgente.action='click';assert.equal(evaluatePractical(u,unsafe).passed,false);
 const falsePositive=clone(goodEmail);falsePositive.messages.rotina.flags=['sender'];assert.equal(evaluatePractical(u,falsePositive).passed,false);
});
test('SOC: permite as duas ordens iniciais e rejeita evidência sem relação e recuperação prematura',()=>{
 const u=practicalFor('oficina-soc'),alternate=clone(goodSoc);alternate.steps=['contain','preserve','investigate','recover'];assert.equal(evaluatePractical(u,alternate).passed,true);
 alternate.steps=['recover','preserve','contain','investigate'];assert.equal(evaluatePractical(u,alternate).passed,false);
 const bad=clone(goodSoc);bad.evidence.push('backup');assert.equal(evaluatePractical(u,bad).passed,false);
});
test('IAM: negar tudo, acesso excessivo, prazo errado e sessões antigas não passam',()=>{
 const u=practicalFor('oficina-iam');for(const modify of [p=>p.lara.active=false,p=>p.rui.permissions.push('admin'),p=>p.rui.duration='permanent',p=>p.caio.revoke=false]){const v=clone(goodIam);modify(v.people);assert.equal(evaluatePractical(u,v).passed,false);}
});
test('API: planos, rascunhos, tentativas, recarga, exclusão e bloqueio de conclusão manual',async()=>{
 const {api,storage}=setup();await call(api,'/login',{role:'technologist'});await call(api,'/tech/enrollment',{plan:'junior',area:'gestao'});
 assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-email',value:goodEmail})).data.passed,true);
 assert.equal((await call(api,'/tech/practical/draft',{unit:'oficina-iam',value:goodIam})).status,403);
 assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-rede',value:goodNetwork})).status,403);
 assert.equal((await call(api,'/tech/complete',{unit:'oficina-email'})).status,400);
 await call(api,'/tech/enrollment',{plan:'senior'});
 const draft=initialPractical('network');draft.rules=[];assert.equal((await call(api,'/tech/practical/draft',{unit:'oficina-rede',value:draft})).status,200);
 const reloaded=createPractice(storage);assert.deepEqual((await call(reloaded,'/tech/progress')).data.drafts['oficina-rede'].value,draft);
 assert.equal((await call(reloaded,'/tech/practical/submit',{unit:'oficina-rede',value:goodNetwork})).data.passed,true);
 let p=(await call(reloaded,'/tech/progress')).data;assert.equal(p.drafts['oficina-rede'],undefined);assert.ok(p.completed.includes('oficina-rede'));
 await call(reloaded,'/tech/practical/submit',{unit:'oficina-rede',value:draft});p=(await call(reloaded,'/tech/progress')).data;assert.equal(p.attempts['oficina-rede'].count,2);assert.ok(p.completed.includes('oficina-rede'));
 await call(reloaded,'/tech/enrollment',{plan:'pleno'});assert.equal((await call(reloaded,'/tech/practical/submit',{unit:'oficina-rede',value:goodNetwork})).status,403);
 await call(reloaded,'/account/delete',{confirmation:'EXCLUIR'});assert.equal(storage.getItem('cyber-academy-render-demo-v1'),null);
});
test('API: valida entradas, não concede acesso a outros perfis e não confirma gravação falha',async()=>{
 const {api,storage}=setup();await call(api,'/login',{role:'student'});assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-email',value:goodEmail})).status,403);
 await call(api,'/login',{role:'technologist'});await call(api,'/tech/enrollment',{plan:'senior'});
 for(const value of [null,{},[],{rules:[{from:'fake',to:'internet',service:'https',action:'allow'}]},{rules:Array(9).fill(goodNetwork.rules[0])}])assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-rede',value})).status,400);
 const notRead=clone(goodSoc);notRead.opened=[];assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-soc',value:notRead})).status,400);
 storage.setItem=()=>{throw Error('Quota');};assert.equal((await call(api,'/tech/practical/draft',{unit:'oficina-rede',value:goodNetwork})).status,507);assert.equal((await call(api,'/tech/progress')).data.drafts?.['oficina-rede'],undefined);
});

const cloudGood={publicRead:false,analyst:'read',editor:'write',logging:true,versioning:true};
const appGood={auth:true,authorization:'owner',fields:'safe'};
const forensicGood={timeline:['login','open','download','end'],preserve:true,hash:true,custody:true,conclusion:'session'};
test('novos modelos: soluções completas passam; configurações iniciais precisam de revisão',()=>{
 for(const [id,kind,value] of [['oficina-nuvem','cloud',cloudGood],['oficina-appsec','appsec',appGood],['oficina-forense','forensics',forensicGood]]){
  assert.equal(evaluatePractical(practicalFor(id),value).passed,true);
  const result=evaluatePractical(practicalFor(id),initialPractical(kind));assert.equal(result.passed,false);assert.ok(result.total>=6);
 }
});
test('nuvem: protege dados sem retirar acesso legítimo; recuperação e auditoria são independentes',()=>{
 const u=practicalFor('oficina-nuvem');
 for(const patch of [{publicRead:true},{analyst:'write'},{analyst:'none'},{editor:'read'},{logging:false},{versioning:false},{analyst:'none',editor:'none'}])assert.equal(evaluatePractical(u,{...cloudGood,...patch}).passed,false,JSON.stringify(patch));
});
test('AppSec: autenticação, autorização no servidor e resposta mínima não se substituem',()=>{
 const u=practicalFor('oficina-appsec');
 for(const patch of [{auth:false},{authorization:'none'},{authorization:'client'},{authorization:'authenticated'},{authorization:'deny'},{fields:'all'}])assert.equal(evaluatePractical(u,{...appGood,...patch}).passed,false,JSON.stringify(patch));
 const deny=evaluatePractical(u,{...appGood,authorization:'deny'});assert.equal(deny.review.find(r=>r.label==='Proprietária autenticada').correct,false);
});
test('forense: normalização de fusos, correlação, integridade e limites da conclusão',()=>{
 const u=practicalFor('oficina-forense');
 for(const patch of [{timeline:['login','download','open','end']},{timeline:['login','open','download','end','backup']},{timeline:['login','open','download']},{preserve:false},{hash:false},{custody:false},{conclusion:'person'},{conclusion:'nothing'}])assert.equal(evaluatePractical(u,{...forensicGood,...patch}).passed,false,JSON.stringify(patch));
 for(const timeline of [['login','login'],['inexistente'],null])assert.throws(()=>evaluatePractical(u,{...forensicGood,timeline}),/inválido/);
});
test('API: planos e validação dos novos modelos; resultado enviado pelo cliente não é aceito',async()=>{
 const {api,storage}=setup();await call(api,'/login',{role:'technologist'});await call(api,'/tech/enrollment',{plan:'junior',area:'infraestrutura'});
 assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-nuvem',value:cloudGood})).data.passed,true);
 assert.equal((await call(api,'/tech/practical/submit',{unit:'oficina-appsec',value:appGood})).status,403);
 await call(api,'/tech/enrollment',{plan:'junior',area:'gestao'});
 assert.equal((await call(api,'/tech/practical/draft',{unit:'oficina-nuvem',value:cloudGood})).status,403);
 await call(api,'/tech/enrollment',{plan:'senior'});
 for(const [unit,value] of [['oficina-appsec',appGood],['oficina-forense',forensicGood]]){
  assert.equal((await call(api,'/tech/practical/draft',{unit,value})).status,200);
  assert.deepEqual((await call(createPractice(storage),'/tech/progress')).data.drafts[unit].value,value);
  assert.equal((await call(api,'/tech/practical/submit',{unit,value})).data.passed,true);
  const failed=await call(api,'/tech/practical/submit',{unit,value:initialPractical(practicalFor(unit).kind),passed:true,score:100});assert.equal(failed.data.passed,false);
  const p=(await call(api,'/tech/progress')).data;assert.equal(p.attempts[unit].count,2);assert.equal(p.drafts[unit],undefined);assert.ok(p.completed.includes(unit));
  assert.equal((await call(api,'/tech/complete',{unit})).status,400);
 }
 for(const [unit,value] of [['oficina-nuvem',{...cloudGood,logging:'true'}],['oficina-appsec',{...appGood,authorization:'execute'}],['oficina-forense',{...forensicGood,timeline:['fake']}]])assert.equal((await call(api,'/tech/practical/submit',{unit,value})).status,400);
});
