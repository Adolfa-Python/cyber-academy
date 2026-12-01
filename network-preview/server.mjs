import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {randomBytes,createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {fresh,snapshot,act} from './engine.mjs';
const hash=t=>createHash('sha256').update(t).digest('hex');
export function makeServer(database=':memory:'){
 const db=new DatabaseSync(database);db.exec('CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, data TEXT NOT NULL, updated INTEGER NOT NULL)');
 const rates=new Map();
 const server=createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'");
 const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));};
 try{
 const url=new URL(req.url,'http://preview');
 if(url.pathname.startsWith('/api/')){
  if(!['GET','POST'].includes(req.method))return send(405,{error:'Método não permitido.'});
  if(req.method==='POST'&&((req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)||req.headers['x-lab-request']!=='1'))return send(403,{error:'Origem não autorizada.'});
  let token=req.headers.cookie?.match(/(?:^|; )lab_session=([a-f0-9]{64})(?:;|$)/)?.[1];
  let row=token&&db.prepare('SELECT data,updated FROM sessions WHERE id=?').get(hash(token));
  if(row&&Date.now()-row.updated>7*86400000)row=null;
  if(!row&&url.pathname!=='/api/session')return send(401,{error:'Abra a prévia para iniciar sua sessão.'});
  if(!row){token=randomBytes(32).toString('hex');row={data:JSON.stringify({current:fresh(),archive:[]})};res.setHeader('Set-Cookie',`lab_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=604800${req.headers['x-forwarded-proto']==='https'?'; Secure':''}`);}
  const key=hash(token),bundle=JSON.parse(row.data);const save=()=>db.prepare('INSERT OR REPLACE INTO sessions VALUES (?,?,?)').run(key,JSON.stringify(bundle),Date.now());
  const bucket=rates.get(key)||{count:0,time:Date.now()};if(Date.now()-bucket.time>60000){bucket.count=0;bucket.time=Date.now();}bucket.count++;rates.set(key,bucket);if(bucket.count>180)return send(429,{error:'Aguarde alguns segundos antes de continuar.'});if(rates.size>10000)rates.clear();
  if(url.pathname==='/api/attempts'&&req.method==='GET')return send(200,bundle.archive.map(a=>({id:a.id,created:a.created,started:a.started,xp:snapshot(a).xp,report:a.report})).reverse());
  if(url.pathname==='/api/session'&&req.method==='GET'){save();return send(200,snapshot(bundle.current));}
  if(url.pathname==='/api/action'&&req.method==='POST'){
   let raw='';for await(const part of req){raw+=part;if(raw.length>16000)return send(413,{error:'Solicitação muito grande.'});}
   const {type,payload={}}=JSON.parse(raw||'{}');if(typeof type!=='string'||!payload||typeof payload!=='object'||Array.isArray(payload))return send(400,{error:'Dados inválidos.'});
   if(type==='reset'){bundle.archive.push(bundle.current);bundle.archive=bundle.archive.slice(-10);bundle.current=fresh();save();return send(200,snapshot(bundle.current));}
   try{const result=act(bundle.current,type,payload);save();return send(200,result);}catch(e){bundle.current.actions.push({id:randomBytes(8).toString('hex'),time:Date.now(),type:'rejected',text:`Ação recusada (${type}): ${e.message}`});save();return send(400,{error:e.message});}
  }
  return send(404,{error:'Rota inexistente.'});
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return send(405,{error:'Método não permitido.'});
 const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/filters.js':'filters.js','/style.css':'style.css','/mark.svg':'mark.svg'};const file=files[url.pathname];if(!file)return send(404,{error:'Não encontrado.'});
 const data=await readFile(new URL(`./public/${file}`,import.meta.url));res.writeHead(200,{'Content-Type':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8'});res.end(req.method==='HEAD'?undefined:data);
 }catch{send(400,{error:'Não foi possível processar a solicitação.'});}
 });server.on('close',()=>db.close());return server;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const s=makeServer(process.env.LAB_DB||new URL('./preview.sqlite',import.meta.url).pathname);s.listen(Number(process.env.PORT||(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:3000)),'0.0.0.0',()=>console.log('Network lab preview ready'));process.on('SIGTERM',()=>s.close());}
