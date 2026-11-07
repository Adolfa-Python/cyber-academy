'use strict';
const {areas,findCourse,publicCourse,gradeLesson} = require('./catalog');

function initialize(db){
  db.exec([
    'CREATE TABLE IF NOT EXISTS course_lesson_progress (',
    ' student_id TEXT NOT NULL, course_id TEXT NOT NULL, lesson_id TEXT NOT NULL,',
    " status TEXT NOT NULL DEFAULT 'completed',",
    ' best_score INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0,',
    ' completed_at TEXT, updated_at TEXT NOT NULL,',
    ' PRIMARY KEY(student_id,course_id,lesson_id),',
    ' FOREIGN KEY(student_id) REFERENCES students(id) ON DELETE CASCADE);',
    'CREATE TABLE IF NOT EXISTS course_resume (',
    ' student_id TEXT NOT NULL, course_id TEXT NOT NULL, lesson_id TEXT NOT NULL,',
    ' updated_at TEXT NOT NULL, PRIMARY KEY(student_id,course_id),',
    ' FOREIGN KEY(student_id) REFERENCES students(id) ON DELETE CASCADE);'
  ].join('\n'));
}
function sameOrigin(req){
  try{
    const raw=req.headers.origin;
    if (!raw || !req.headers.host) return false;
    const origin=new URL(raw);
    return ['https:','http:'].includes(origin.protocol) && origin.host.toLowerCase()===String(req.headers.host).toLowerCase();
  }catch{return false;}
}
function progressOf(db,studentId,courseId){
  const rows=db.prepare('SELECT lesson_id,status,best_score,attempts,completed_at FROM course_lesson_progress WHERE student_id=? AND course_id=?').all(studentId,courseId);
  const progress={};
  for(const row of rows) progress[row.lesson_id]={
    completed:row.status==='completed', bestScore:row.best_score,
    attempts:row.attempts, completedAt:row.completed_at
  };
  const resume=db.prepare('SELECT lesson_id FROM course_resume WHERE student_id=? AND course_id=?').get(studentId,courseId);
  return {progress,lastLessonId:resume?.lesson_id || null};
}
function lessonFrom(body){
  const course=findCourse(body?.courseId);
  if(!course)return {error:'Curso não encontrado.'};
  const lesson=course.lessons.find(l=>l.id===body?.lessonId);
  if(!lesson)return {error:'Aula não encontrada.'};
  return {course,lesson};
}
async function handle(req,res,url,ctx){
  const {db,getAuth,readBody,json}=ctx;
  const pathname=url.pathname;
  if(!pathname.startsWith('/api/learning/'))return false;
  try{
    const user=getAuth(req);
    if(!user)return json(res,401,{ok:false,error:'Entre como aluno para acessar os cursos.'});
    if(user.role!=='student'||!user.studentId)return json(res,403,{ok:false,error:'A área de estudos está disponível para alunos.'});
    if(!db.prepare('SELECT id FROM students WHERE id=?').get(user.studentId)){
      return json(res,403,{ok:false,error:'Perfil de aluno indisponível.'});
    }

    if(req.method==='GET'&&pathname==='/api/learning/catalog'){
      const published=areas.map(a=>{
        const c=findCourse(a.id);
        let completed=0,total=0;
        if(c){
          total=c.lessons.length;
          const row=db.prepare("SELECT COUNT(*) AS n FROM course_lesson_progress WHERE student_id=? AND course_id=? AND status='completed'").get(user.studentId,a.id);
          completed=row?.n||0;
        }
        return {...a,available:!!c,publishedLessons:total,completedLessons:completed,percent:total?Math.round(completed/total*100):0};
      });
      return json(res,200,{ok:true,areas:published,plannedVideos:areas.reduce((sum,a)=>sum+a.plannedVideos,0)});
    }
    const match=pathname.match(/^\/api\/learning\/courses\/([a-z0-9-]+)$/);
    if(req.method==='GET'&&match){
      const course=findCourse(match[1]);
      if(!course)return json(res,404,{ok:false,error:'Este curso ainda está em preparação.'});
      const status=progressOf(db,user.studentId,course.id);
      const completed=course.lessons.filter(l=>status.progress[l.id]?.completed).length;
      return json(res,200,{
        ok:true, course:publicCourse(course),
        ...status, percent:Math.round(completed/course.lessons.length*100),
        completedLessons:completed,totalLessons:course.lessons.length
      });
    }

    if(req.method==='POST'&&['/api/learning/visit','/api/learning/complete','/api/learning/submit'].includes(pathname)){
      if(!sameOrigin(req))return json(res,403,{ok:false,error:'Origem da solicitação não permitida.'});
      if(!String(req.headers['content-type']||'').startsWith('application/json'))
        return json(res,415,{ok:false,error:'Envie os dados em JSON.'});
      const body=await readBody(req);
      const target=lessonFrom(body);
      if(target.error)return json(res,404,{ok:false,error:target.error});
      const {course,lesson}=target;
      const timestamp=new Date().toISOString();
      const studentId=user.studentId;
      if(pathname==='/api/learning/visit'){
        db.prepare("INSERT INTO course_resume(student_id,course_id,lesson_id,updated_at) VALUES(?,?,?,?) ON CONFLICT(student_id,course_id) DO UPDATE SET lesson_id=excluded.lesson_id,updated_at=excluded.updated_at")
          .run(studentId,course.id,lesson.id,timestamp);
        return json(res,200,{ok:true});
      }
      if(pathname==='/api/learning/complete'){
        if(!['reading','video'].includes(lesson.type))return json(res,400,{ok:false,error:'Avaliações devem ser enviadas para correção.'});
        db.prepare("INSERT INTO course_lesson_progress(student_id,course_id,lesson_id,status,completed_at,updated_at) VALUES(?,?,?,'completed',?,?) ON CONFLICT(student_id,course_id,lesson_id) DO UPDATE SET status='completed',completed_at=COALESCE(course_lesson_progress.completed_at,excluded.completed_at),updated_at=excluded.updated_at")
          .run(studentId,course.id,lesson.id,timestamp,timestamp);
        return json(res,200,{ok:true,completed:true});
      }
      if(!['quiz','case'].includes(lesson.type))return json(res,400,{ok:false,error:'Esta aula não possui avaliação.'});
      const result=gradeLesson(lesson,body.answers);
      const pass=result.passed?1:0;
      db.prepare("INSERT INTO course_lesson_progress(student_id,course_id,lesson_id,status,best_score,attempts,completed_at,updated_at) VALUES(?,?,?, ?,?,1,?,?) ON CONFLICT(student_id,course_id,lesson_id) DO UPDATE SET status=CASE WHEN course_lesson_progress.status='completed' OR excluded.status='completed' THEN 'completed' ELSE 'in_progress' END,best_score=MAX(course_lesson_progress.best_score,excluded.best_score),attempts=course_lesson_progress.attempts+1,completed_at=COALESCE(course_lesson_progress.completed_at,excluded.completed_at),updated_at=excluded.updated_at")
        .run(studentId,course.id,lesson.id,pass?'completed':'in_progress',result.score,pass?timestamp:null,timestamp);
      return json(res,200,{ok:true,...result});
    }
    return json(res,404,{ok:false,error:'Recurso de aprendizagem não encontrado.'});
  }catch(error){
    console.error('Learning API:',error);
    return json(res,500,{ok:false,error:'Não foi possível processar esta solicitação.'});
  }
}
module.exports={initialize,handle,progressOf,sameOrigin};
