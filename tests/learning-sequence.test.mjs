import test from 'node:test';
import assert from 'node:assert/strict';
import {topics,courseUnits,readingSections,questionsFor,isAvailable,findUnit,mergeLearningUnit} from '../src/tech-content.js';
import {documentFromUnit,validateDocument,unitFromDocument,publicUnit} from '../src/editor-model.js';
import {createPractice} from '../src/practice-api.js';
test('all eleven subjects have seven unique steps, 5/10 questions and eleven reading sections',()=>{
 assert.equal(topics.length,11);
 for(const t of topics){const units=courseUnits(t.id).filter(u=>u.step);assert.deepEqual(units.map(u=>u.step),[1,2,3,4,5,6,7]);assert.deepEqual(units.map(u=>u.module),[1,1,1,2,2,2,2]);assert.deepEqual(units.map(u=>u.type),['video','text','quiz','video','text','text','quiz']);assert.equal(new Set(units.map(u=>u.id)).size,7);assert.deepEqual(units.filter(u=>u.type==='text').map(u=>readingSections(u).length),[5,3,3]);assert.equal(questionsFor(units[2]).length,5);assert.equal(units[6].questionCount,10);assert.equal(questionsFor(units[6]).length,10);assert.equal(isAvailable(units[6]),true);for(const section of t.sections)assert.ok(readingSections(units[1]).some(s=>s.text.includes(section.text)));}
});
test('editor preserves step metadata and publishes ten-question final activity without answer leakage',()=>{
 const d=documentFromUnit(findUnit('rede-quiz-aplicacao'));const questions=questionsFor(findUnit('rede-quiz'));d.questions=[...questions,...questions];assert.equal(validateDocument(d,true).questions.length,10);const published=unitFromDocument(d,4);assert.equal(published.step,7);assert.equal(published.module,2);assert.equal(published.questionCount,10);assert.equal(questionsFor(published).length,10);assert.ok(isAvailable(published));assert.equal(publicUnit(published).questions[0].correct,undefined);assert.throws(()=>validateDocument({...d,questions},true),/10 questões/);
 const reading=findUnit('rede-text-aprofundamento'),doc=documentFromUnit(reading);doc.sections=doc.sections.map(s=>({...s,text:'Conteúdo editorial revisado.'}));const edited=mergeLearningUnit(reading,unitFromDocument(doc,4));assert.equal(edited.step,5);assert.equal(readingSections(edited)[0].text,'Conteúdo editorial revisado.');
});
test('old progress and notes survive; reserved lessons never grant completion or accept answers',async()=>{
 const state={role:'technologist',rounds:[],seen:{},techEnrollment:{plan:'pleno'},techProgress:{completed:['rede-text','rede-quiz'],notes:{'rede-text':'Minha anotação'},attempts:{'rede-quiz':{score:5,total:5,contentVersion:3}},resume:{unit:'rede-text',area:'infraestrutura'}}};
 const m=new Map([['cyber-academy-render-demo-v1',JSON.stringify(state)]]),storage={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};const api=createPractice(storage);const progress=await(await api('/tech/progress',undefined,false)).json();assert.deepEqual(progress.completed,state.techProgress.completed);assert.equal(progress.notes['rede-text'],'Minha anotação');assert.equal(progress.attempts['rede-quiz'].score,5);
 for(const suffix of ['video','video-pratica'])assert.equal((await api('/tech/complete',{unit:'nuvem-'+suffix},true)).status,409);
 assert.equal((await api('/tech/answer',{unit:'nuvem-quiz-aplicacao',answers:[]},true)).status,400);
});

test('all 33 readings are published and contain substantive sections',()=>{for(const t of topics){for(const u of courseUnits(t.id).filter(u=>u.type==='text')){assert.ok(isAvailable(u));for(const s of readingSections(u)){assert.ok(s.text.length>180);assert.ok(!s.text.includes('Conteúdo em preparação'));}}}});

test('all activities link to published readings in the same subject and submit correctly',async()=>{
 const state={role:'technologist',rounds:[],seen:{},techEnrollment:{plan:'pleno'},techProgress:{completed:['rede-text'],notes:{'rede-text':'Preservar'},attempts:{}}};
 const m=new Map([['cyber-academy-render-demo-v1',JSON.stringify(state)]]),storage={getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};const api=createPractice(storage);let total=0;
 for(const topic of topics){const quizzes=courseUnits(topic.id).filter(u=>u.type==='quiz');const fundamentals=new Set(questionsFor(quizzes[0]).map(q=>q.prompt));
 for(const unit of quizzes){const qs=questionsFor(unit);total+=qs.length;for(const q of qs){assert.ok(q.options[q.correct]);assert.ok(q.explanation.length>30);const ref=findUnit(q.studyReference.unit);assert.equal(ref.type,'text');assert.equal(ref.area,unit.area);assert.ok(ref.id.startsWith(topic.id+'-'));assert.ok(isAvailable(ref));if(unit.step===7)assert.ok(!fundamentals.has(q.prompt));}
 const response=await api('/tech/answer',{unit:unit.id,answers:qs.map(q=>q.correct),contentVersion:unit.contentVersion},true);assert.equal(response.status,200);const result=await response.json();assert.equal(result.score,qs.length);assert.equal(result.review.length,qs.length);
 }}assert.equal(total,165);const progress=await(await api('/tech/progress',undefined,false)).json();assert.ok(progress.completed.includes('rede-text'));assert.equal(progress.notes['rede-text'],'Preservar');
});
