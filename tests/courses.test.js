'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {DatabaseSync}=require('node:sqlite');
const {areas,findCourse,publicCourse,gradeLesson}=require('../course-data/catalog');
const {initialize,progressOf,sameOrigin}=require('../course-data/api');

test('plano contém 11 especialidades e 86 videoaulas planejadas',()=>{
  assert.equal(areas.length,11);
  assert.equal(areas.reduce((n,a)=>n+a.plannedVideos,0),86);
  assert.equal(new Set(areas.map(a=>a.id)).size,11);
});
test('conteúdo público nunca expõe gabaritos ou explicações antes da correção',()=>{
  const item=publicCourse(findCourse('rede'));
  assert.ok(item);
  assert.equal(item.lessons.length,6);
  assert.ok(!JSON.stringify(item).includes('"correct"'));
  assert.ok(!JSON.stringify(item).includes('"explanation"'));
});
test('avaliação aprova com 80% e reprova abaixo disso',()=>{
  const quiz=findCourse('rede').lessons.find(l=>l.type==='quiz');
  const good={};quiz.questions.forEach(q=>{good[q.id]=q.correct});
  const passed=gradeLesson(quiz,good);
  assert.equal(passed.score,100);assert.equal(passed.passed,true);
  good[quiz.questions[0].id]=-1;
  assert.equal(gradeLesson(quiz,good).score,80);
  assert.equal(gradeLesson(quiz,good).passed,true);
  good[quiz.questions[1].id]=-1;
  assert.equal(gradeLesson(quiz,good).score,60);
  assert.equal(gradeLesson(quiz,good).passed,false);
});
test('gabaritos não podem ser enviados diretamente nas respostas do usuário',()=>{
  const quiz=findCourse('rede').lessons.find(l=>l.type==='quiz');
  const malformed={};quiz.questions.forEach(q=>malformed[q.id]=String(q.correct));
  assert.equal(gradeLesson(quiz,malformed).score,0);
});
test('progresso e ponto de retomada separados por estudante',()=>{
  const db=new DatabaseSync(':memory:');
  db.exec("PRAGMA foreign_keys=ON;CREATE TABLE students(id TEXT PRIMARY KEY);INSERT INTO students(id) VALUES('A'),('B');");
  initialize(db);
  db.prepare("INSERT INTO course_lesson_progress(student_id,course_id,lesson_id,status,best_score,attempts,updated_at) VALUES(?,?,?,?,?,?,?)")
    .run('A','rede','rede-intro','completed',0,0,new Date().toISOString());
  db.prepare("INSERT INTO course_resume(student_id,course_id,lesson_id,updated_at) VALUES(?,?,?,?)")
    .run('A','rede','rede-vpn',new Date().toISOString());
  assert.equal(progressOf(db,'A','rede').progress['rede-intro'].completed,true);
  assert.equal(progressOf(db,'A','rede').lastLessonId,'rede-vpn');
  assert.deepEqual(progressOf(db,'B','rede'),{progress:{},lastLessonId:null});
  db.close();
});
test('operações que alteram progresso rejeitam requisições sem Origin confiável',()=>{
  assert.equal(sameOrigin({headers:{origin:'http://localhost:3000',host:'localhost:3000'}}),true);
  assert.equal(sameOrigin({headers:{origin:'https://example.net',host:'localhost:3000'}}),false);
  assert.equal(sameOrigin({headers:{host:'localhost:3000'}}),false);
});
