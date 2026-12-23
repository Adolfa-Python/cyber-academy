import test from 'node:test';
import assert from 'node:assert/strict';
import {topics,courseUnits,readingSections,questionsFor,isAvailable,findUnit,mergeLearningUnit} from '../src/tech-content.js';
import {documentFromUnit,validateDocument,unitFromDocument,publicUnit} from '../src/editor-model.js';
import {createPractice} from '../src/practice-api.js';
test('all eleven subjects have 19 stable steps with two extra items of each type in each module',()=>{
 assert.equal(topics.length,11);
 for(const t of topics){
  const units=courseUnits(t.id).filter(u=>u.step),old=units.filter(u=>!u.extension);
  assert.deepEqual(units.map(u=>u.step),Array.from({length:19},(_,i)=>i+1));assert.equal(new Set(units.map(u=>u.id)).size,19);
  assert.deepEqual(old.map(u=>u.contentStep),[1,2,3,4,5,6,7]);
  assert.deepEqual(old.filter(u=>u.type==='text'&&!u.extension).map(u=>readingSections(u).length),[5,3,3]);
  assert.equal(questionsFor(old[2]).length,5);assert.equal(questionsFor(old[6]).length,10);
  for(const module of [1,2]){
   const group=units.filter(u=>u.module===module);assert.equal(group.length,module===1?9:10);
   for(const type of ['text','video','quiz'])assert.equal(group.filter(u=>u.extension&&u.type===type).length,2);
   for(const u of group.filter(u=>u.extension)){assert.equal(isAvailable(u),u.type!=='video');if(u.type==='quiz'){assert.equal(u.questionCount,module===1?5:10);assert.equal(questionsFor(u).length,u.questionCount);}if(u.type==='text')assert.ok(readingSections(u).every(s=>s.title&&s.text));}
  }
  const readings=units.filter(u=>u.type==='text');
  const bank=units.filter(u=>u.type==='quiz').flatMap(questionsFor);
  assert.equal(readings.length,7);
  for(const lesson of readings){
   const review=lesson.reviewQuestion;
   assert.ok(readingSections(lesson).every(s=>s.text.includes('\n\n')&&s.title));
   const source=bank.find(q=>q.prompt===review.prompt);
   assert.ok(source,lesson.id);
   assert.equal(review.options[review.correct],source.options[source.correct]);
   assert.equal(review.explanation,source.explanation);
  }
 }
});
test('editor preserves step metadata and publishes ten-question final activity without answer leakage',()=>{
 const d=documentFromUnit(findUnit('rede-quiz-aplicacao'));const questions=questionsFor(findUnit('rede-quiz'));d.questions=[...questions,...questions];assert.equal(validateDocument(d,true).questions.length,10);const published=unitFromDocument(d,4);assert.equal(published.step,13);assert.equal(published.module,2);assert.equal(published.questionCount,10);assert.equal(questionsFor(published).length,10);assert.ok(isAvailable(published));assert.equal(publicUnit(published).questions[0].correct,undefined);assert.throws(()=>validateDocument({...d,questions},true),/10 questões/);
 const reading=findUnit('rede-text-aprofundamento'),doc=documentFromUnit(reading);doc.sections=doc.sections.map(s=>({...s,text:'Conteúdo editorial revisado.'}));const edited=mergeLearningUnit(reading,unitFromDocument(doc,4));assert.equal(edited.step,11);assert.equal(readingSections(edited)[0].text,'Conteúdo editorial revisado.');
});
test('old progress and notes survive; reserved lessons never grant completion or accept answers',async()=>{
 const state={role:'technologist',rounds:[],seen:{},techEnrollment:{plan:'pleno'},techProgress:{completed:['rede-text','rede-quiz'],notes:{'rede-text':'Minha anotação'},attempts:{'rede-quiz':{score:5,total:5,contentVersion:3}},resume:{unit:'rede-text',area:'infraestrutura'}}};
 const m=new Map([['cyber-academy-render-demo-v1',JSON.stringify(state)]]),storage={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};const api=createPractice(storage);const progress=await(await api('/tech/progress',undefined,false)).json();assert.deepEqual(progress.completed,state.techProgress.completed);assert.equal(progress.notes['rede-text'],'Minha anotação');assert.equal(progress.attempts['rede-quiz'].score,5);
 for(const suffix of ['video','video-pratica'])assert.equal((await api('/tech/complete',{unit:'nuvem-'+suffix},true)).status,409);
 assert.equal((await api('/tech/answer',{unit:'nuvem-quiz-aplicacao',answers:[]},true)).status,400);
});

test('original 33 readings are published and contain substantive sections',()=>{for(const t of topics){for(const u of courseUnits(t.id).filter(u=>u.type==='text'&&!u.extension)){assert.ok(isAvailable(u));for(const s of readingSections(u)){assert.ok(s.text.length>180);assert.ok(!s.text.includes('Conteúdo em preparação'));}}}});

test('all activities link to published readings in the same subject and submit correctly',async()=>{
 const state={role:'technologist',rounds:[],seen:{},techEnrollment:{plan:'pleno'},techProgress:{completed:['rede-text'],notes:{'rede-text':'Preservar'},attempts:{}}};
 const m=new Map([['cyber-academy-render-demo-v1',JSON.stringify(state)]]),storage={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};const api=createPractice(storage);let total=0;
 for(const topic of topics){const quizzes=courseUnits(topic.id).filter(u=>u.type==='quiz'&&isAvailable(u));const fundamentals=new Set(questionsFor(quizzes[0]).map(q=>q.prompt));
 for(const unit of quizzes){const qs=questionsFor(unit);total+=qs.length;for(const q of qs){assert.ok(q.options[q.correct]);assert.ok(q.explanation.length>30);const ref=findUnit(q.studyReference.unit);assert.equal(ref.type,'text');assert.equal(ref.area,unit.area);assert.ok(ref.id.startsWith(topic.id+'-'));assert.ok(isAvailable(ref));if(unit.contentStep===7)assert.ok(!fundamentals.has(q.prompt));}
 const response=await api('/tech/answer',{unit:unit.id,answers:qs.map(q=>q.correct),contentVersion:unit.contentVersion},true);assert.equal(response.status,200);const result=await response.json();assert.equal(result.score,qs.length);assert.equal(result.review.length,qs.length);
 }}assert.equal(total,495);const progress=await(await api('/tech/progress',undefined,false)).json();assert.ok(progress.completed.includes('rede-text'));assert.equal(progress.notes['rede-text'],'Preservar');
});

test('extended readings grant progress, quizzes require submission and videos stay reserved',async()=>{
 const m=new Map(),storage={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)};
 const api=createPractice(storage);
 await api('/login',{role:'technologist'},true);
 await api('/tech/enrollment',{plan:'pleno'},true);
 for(const topic of topics)for(const unit of courseUnits(topic.id).filter(u=>u.extension)){
  const response=await api('/tech/complete',{unit:unit.id},true);
  assert.equal(response.status,unit.type==='video'?409:unit.type==='quiz'?400:200);
  const doc=documentFromUnit(unit);
  if(unit.type==='video')assert.throws(()=>validateDocument(doc,true));
  else assert.equal(unitFromDocument(validateDocument(doc,true),4).id,unit.id);
 }
});
