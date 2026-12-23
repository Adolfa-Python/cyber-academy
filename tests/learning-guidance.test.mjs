import test from 'node:test';
import assert from 'node:assert/strict';
import {courseUnits,findUnit,questionsFor,readingSections,isAvailable,topics} from '../src/tech-content.js';
import {learningProgress,lessonObjective,relatedLabs} from '../src/learning-guidance.js';
import {documentFromUnit,validateDocument,unitFromDocument} from '../src/editor-model.js';
import {createPractice} from '../src/practice-api.js';

test('network model preserves published readings and final activity; every final question is distinct',()=>{
 const steps=courseUnits('rede').filter(u=>u.step);
 assert.deepEqual(steps.filter(isAvailable).map(u=>u.step),[2,3,5,6,8,9,11,12,13,15,16,18,19]);
 for(const unit of steps.filter(u=>[5,6].includes(u.contentStep))){
  assert.equal(readingSections(unit).length,3);
  assert.ok(readingSections(unit).every(s=>s.text.length>100));
  const edited=unitFromDocument(validateDocument(documentFromUnit(unit),true),4);
  assert.deepEqual(readingSections(edited),readingSections(unit));
 }
 const qs=questionsFor(findUnit('rede-quiz-aplicacao')),old=new Set(questionsFor(steps[2]).map(q=>q.prompt));
 assert.equal(qs.length,10);assert.equal(new Set(qs.map(q=>q.prompt)).size,10);
 assert.ok(qs.every(q=>!old.has(q.prompt)&&q.explanation.length>50&&q.options[q.correct]));
 assert.equal(validateDocument(documentFromUnit(findUnit('rede-quiz-aplicacao')),true).questions.length,10);
 for(const topic of topics)for(const u of courseUnits(topic.id).filter(u=>u.step))assert.ok(lessonObjective(u));
 for(const ids of Object.values(relatedLabs))for(const id of ids)assert.equal(findUnit(id).type,'practical');
});

test('module progress excludes reserved content, duplicate completions and other subjects',()=>{
 const steps=courseUnits('rede').filter(u=>u.step),completed=['rede-text','rede-text','rede-video','nuvem-text','rede-text-exemplos'];
 assert.deepEqual(learningProgress(steps.filter(u=>u.module===1),completed),{total:6,available:6,pending:0,completed:1,finished:false});
 assert.deepEqual(learningProgress(steps.filter(u=>u.module===2),completed),{total:7,available:7,pending:0,completed:1,finished:false});
 assert.deepEqual(learningProgress([],completed),{total:0,available:0,pending:0,completed:0,finished:false});
});

test('ten-question submission, drafts, completion and old learner data survive reload',async()=>{
 const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 storage.setItem('cyber-academy-render-demo-v1',JSON.stringify({role:'technologist',rounds:[],seen:{},techEnrollment:{plan:'pleno'},techProgress:{completed:['rede-text','rede-quiz'],notes:{'rede-text':'Anotação anterior'},attempts:{'rede-quiz':{score:5,total:5,contentVersion:3}}}}));
 const api=createPractice(storage),unit=findUnit('rede-quiz-aplicacao'),answers=questionsFor(unit).map(q=>q.correct);
 assert.equal((await api('/tech/answer',{unit:unit.id,answers:answers.slice(0,5),contentVersion:3},true)).status,400);
 const wrong=answers.map((a,i)=>i===0?(a+1)%unit.questions[i].options.length:a);
 const failed=await(await api('/tech/answer',{unit:unit.id,answers:wrong,contentVersion:3},true)).json();
 assert.equal(failed.score,9);assert.equal(failed.passed,false);assert.ok(failed.review[0].explanation);
 const passed=await(await api('/tech/answer',{unit:unit.id,answers,contentVersion:3},true)).json();
 assert.equal(passed.total,10);assert.equal(passed.passed,true);
 for(const id of ['rede-text-aprofundamento','rede-text-exemplos'])assert.equal((await api('/tech/complete',{unit:id},true)).status,200);
 assert.equal((await api('/tech/complete',{unit:'rede-video-pratica'},true)).status,409);
 await api('/tech/answer',{unit:unit.id,answers:wrong,contentVersion:3},true);
 const reloaded=createPractice(storage),progress=await(await reloaded('/tech/progress',undefined,false)).json();
 assert.ok(progress.completed.includes(unit.id));assert.ok(progress.completed.includes('rede-quiz'));
 assert.equal(progress.notes['rede-text'],'Anotação anterior');assert.equal(progress.attempts['rede-quiz'].score,5);
 assert.equal(progress.attempts[unit.id].total,10);
});

test('each optional lab belongs to exactly one course in its area, outside the required steps',()=>{
 const seen=new Set();
 for(const topic of topics){
  const units=courseUnits(topic.id);
  const labs=units.filter(u=>['lab','practical'].includes(u.type));
  assert.deepEqual(learningProgress(units,labs.map(u=>u.id)),learningProgress(units.filter(u=>u.step),[]));
  for(const lab of labs){
   assert.equal(lab.area,topic.area);
   assert.ok(!seen.has(lab.id));
   seen.add(lab.id);
  }
 }
 assert.equal(seen.size,13);
 assert.deepEqual(relatedLabs.incidentes.sort(),['lab-decisao','lab-incidente','oficina-forense']);
 assert.deepEqual(relatedLabs.rede,['oficina-rede']);
});
