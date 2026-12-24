import {firstApproval} from '../src/final-exams.js';
import {validAnswer} from '../src/question-formats.js';
import test from 'node:test';import assert from 'node:assert/strict';
import {topics,labs,findUnit,questionsFor} from '../src/tech-content.js';import {createPractice} from '../src/practice-api.js';import {validateDocument,documentFromUnit} from '../src/editor-model.js';
function setup(){const m=new Map(),storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};const api=createPractice(storage);const call=async(path,body)=>{const r=await api(path,body,body!==undefined);return {status:r.status,data:await r.json()};};return {call,storage};}
test('each course and decision activity contains 5 to 10 distinct complete questions',()=>{for(const u of [...topics.map(t=>findUnit(t.id+'-quiz')),...labs]){const qs=questionsFor(u.type?u:{...u,type:'lab'});assert.ok(qs.length>=5&&qs.length<=10);assert.equal(new Set(qs.map(q=>q.prompt)).size,qs.length);for(const q of qs){assert.ok(q.options[q.correct]);assert.ok(q.explanation.length>20);}}});
test('draft survives reload, incomplete delivery fails, successful delivery clears draft and preserves earlier completion',async()=>{const {call,storage}=setup(),unit=findUnit('iam-quiz'),answers=questionsFor(unit).map(q=>q.correct);await call('/login',{role:'technologist'});await call('/tech/enrollment',{plan:'junior',area:'gestao'});const partial=[answers[0],null,null,null,null];assert.equal((await call('/tech/activity/draft',{unit:unit.id,answers:partial,contentVersion:3})).status,200);const api2=createPractice(storage);assert.deepEqual((await(await api2('/tech/progress',undefined,false)).json()).activityDrafts[unit.id].answers,partial);assert.equal((await call('/tech/answer',{unit:unit.id,answers:partial,contentVersion:3})).status,400);assert.equal((await call('/tech/answer',{unit:unit.id,answers,contentVersion:3})).data.passed,true);let p=(await call('/tech/progress')).data;assert.equal(p.activityDrafts[unit.id],undefined);assert.ok(p.completed.includes(unit.id));assert.equal((await call('/tech/answer',{unit:unit.id,answers:answers.map(a=>(a+1)%3),contentVersion:3})).data.passed,false);assert.ok((await call('/tech/progress')).data.completed.includes(unit.id));});
test('draft validation checks plan, type, versions and choice bounds',async()=>{const {call}=setup();await call('/login',{role:'technologist'});await call('/tech/enrollment',{plan:'junior',area:'gestao'});const body={unit:'iam-quiz',answers:[null,null,null,null,null],contentVersion:3};assert.equal((await call('/tech/activity/draft',{...body,unit:'rede-quiz'})).status,403);assert.equal((await call('/tech/activity/draft',{...body,unit:'iam-text'})).status,400);assert.equal((await call('/tech/activity/draft',{...body,contentVersion:2})).status,409);assert.equal((await call('/tech/activity/draft',{...body,answers:[99,null,null,null,null]})).status,400);assert.equal((await call('/tech/activity/draft',{...body,answers:[null]})).status,400);assert.equal((await call('/tech/answer',{...body,contentVersion:2})).status,409);});
test('editor permits incomplete drafts and enforces question count by learning step',()=>{const d=documentFromUnit(findUnit('iam-quiz'));assert.equal(validateDocument(d,true).questions.length,5);assert.doesNotThrow(()=>validateDocument({...d,questions:d.questions.slice(0,1)}));assert.throws(()=>validateDocument({...d,questions:d.questions.slice(0,4)},true));assert.throws(()=>validateDocument({...d,questions:[...d.questions,...d.questions]},true));assert.equal(validateDocument({...d,id:'iam-quiz-aplicacao',questions:[...d.questions,...d.questions]},true).questions.length,10);assert.throws(()=>validateDocument({...d,questions:[...d.questions,...d.questions,d.questions[0]]},true));});

test('one final exam per area covers every subject and both modules',()=>{
 const areas=new Set(topics.map(t=>t.area));
 assert.equal(areas.size,3);
 for(const topic of topics)assert.equal(findUnit('final-'+topic.id),undefined);
 const prompts=new Set();
 for(const area of areas){
  const unit=findUnit('final-'+area),qs=questionsFor(unit);
  assert.equal(unit.area,area);
  assert.equal(qs.length,20);
  const refs=qs.map(q=>findUnit(q.studyReference.unit));
  for(const t of topics.filter(t=>t.area===area)){
   const readings=refs.filter(r=>r.topic.id===t.id);
   assert.deepEqual(new Set(readings.map(r=>r.module)),new Set([1,2]));
   assert.ok(readings.length===(area==='infraestrutura'?4:6)||area!=='infraestrutura'&&readings.length===7);
  }
  for(const ref of refs){assert.equal(ref.area,area);assert.equal(ref.type,'text');}
  for(const q of qs){
   assert.ok(!prompts.has(q.prompt));prompts.add(q.prompt);
   assert.equal(q.options.length,4);
   assert.equal(new Set(q.options).size,4);
   assert.deepEqual([...q.displayOrder].sort(),[0,1,2,3]);
   assert.ok(q.options[q.correct]&&q.explanation.length>20);
  }
 }
});

test('area exam drafts and grades are shared within the area only',async()=>{
 const {call}=setup();
 await call('/login',{role:'technologist'});
 await call('/tech/enrollment',{plan:'junior',area:'infraestrutura'});
 const body=id=>({unit:'final-'+id,contentVersion:1,answers:questionsFor(findUnit('final-'+id)).map(q=>q.correct)});
 assert.equal((await call('/tech/answer',body('gestao'))).status,403);
 const draft=body('infraestrutura');draft.answers[0]=null;
 assert.equal((await call('/tech/answer',draft)).status,400);
 assert.equal((await call('/tech/activity/draft',draft)).status,200);
 await call('/tech/enrollment',{plan:'senior'});
 const attempt=body('operacoes');attempt.answers[1]=(attempt.answers[1]+1)%4;
 assert.equal((await call('/tech/answer',attempt)).data.score,19);
 const p=(await call('/tech/progress')).data;
 assert.deepEqual(p.activityDrafts['final-infraestrutura'].answers,draft.answers);
 assert.equal(p.attempts['final-infraestrutura'],undefined);
 assert.equal((await call('/tech/answer',body('infraestrutura'))).data.score,20);
});

test('final certificates require 16/20 and retain the first passing date across retries', async()=>{
 const {call}=setup();
 await call('/login',{role:'technologist'});
 await call('/tech/enrollment',{plan:'senior'});
 for(const area of ['infraestrutura','operacoes','gestao']){
  const unit='final-'+area,qs=questionsFor(findUnit(unit));
  const body={unit,contentVersion:1,answers:qs.map((q,i)=>i<15?q.correct:(q.correct+1)%4)};
  await call('/tech/activity/draft',body);
  assert.ok(!(await call('/tech/progress')).data.attemptHistory?.[unit]);
  const first=await call('/tech/answer',body);
  assert.equal(first.data.score,15);
  assert.equal(first.data.passed,false);
  const before=(await call('/tech/progress')).data;
  assert.ok(!before.completed.includes(unit));
  const legacy={...before.attemptHistory[unit][0],passed:true,submitted:1};
  const issue=history=>firstApproval(history,findUnit(unit),qs,validAnswer);
  assert.equal(issue([legacy]),undefined);
  const second=await call('/tech/answer',{...body,answers:qs.map((q,i)=>i<16?q.correct:(q.correct+1)%4)});
  assert.equal(second.data.score,16);
  assert.equal(second.data.passed,true);
  await call('/tech/answer',body);
  const data=(await call('/tech/progress')).data;
  const history=data.attemptHistory[unit];
  assert.ok(history[1].submitted);
  assert.equal(issue([legacy,...history]),history[1].submitted);
  assert.ok(data.completed.includes(unit));
 }
 const quiz=findUnit('rede-quiz');
 const ordinary=await call('/tech/answer',{unit:quiz.id,contentVersion:quiz.contentVersion,answers:questionsFor(quiz).map(q=>(q.correct+1)%3)});
 assert.equal(ordinary.data.passed,false);
});

import {certificateStatus} from '../src/final-exams.js';
test('certificate requires both finals in the same area, in either order',()=>{
 for(const area of ['infraestrutura','operacoes','gestao']){
  const exam=findUnit('final-'+area),lab='final-lab-'+area;
  const data={completed:['lab-rede','final-lab-other'],attemptHistory:{'final-lab-other':[{passed:true,submitted:100}]}};
  const status=()=>certificateStatus(data,exam);
  assert.equal(status().count,0);
  const attempt={submitted:200,contentVersion:exam.contentVersion,answers:questionsFor(exam).map(q=>q.correct),score:20,total:20};
  data.attemptHistory[exam.id]=[attempt];
  assert.equal(status().count,1);
  assert.equal(status().date,null);
  data.completed.push(lab);
  data.attemptHistory[lab]=[{passed:true,submitted:300}];
  assert.equal(status().date,300);
  attempt.submitted=400;
  assert.equal(status().date,400);
  attempt.score=15;
  assert.equal(status().date,null);
  assert.equal(status().count,1);
 }
});
