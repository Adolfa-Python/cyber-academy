import {makeServer} from './network-preview/server.mjs';
const laboratory=makeServer();
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist/client');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff'};
export const server=createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replaceAll('\\','/');}catch{res.writeHead(400);res.end();return;}
 if(pathname==='/laboratorio-redes'){res.writeHead(302,{Location:'/laboratorio-redes/'});res.end();return;}
 if(pathname.startsWith('/laboratorio-redes/')){req.url=req.url.replace('/laboratorio-redes','');laboratory.emit('request',req,res);return;}
 if(/^\/(?:api(?:\/|$)|campus(?:\/|$)|signin-with-chatgpt)/i.test(pathname)){res.writeHead(403,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end('Indisponível nesta demonstração. Mapa Campus bloqueado.');return;}
 if(pathname==='/healthz'){res.writeHead(200,{'Content-Type':'application/json'});res.end('{"ok":true,"mode":"browser-demo"}');return;}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 let file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);res.end();return;}
 try{if(!(await stat(file)).isFile())throw Error();}catch{if(path.extname(pathname)){res.writeHead(404);res.end();return;}file=path.join(root,'index.html');}
 try{const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':file.endsWith('.html')?'no-cache':'public, max-age=3600'});res.end(req.method==='HEAD'?undefined:body);}catch{res.writeHead(500);res.end('Build indisponível');}
});
if(process.env.NODE_ENV!=='test')server.listen(Number(process.env.PORT||4174),'0.0.0.0',()=>console.log('Cyber Academy browser demo ready'));
process.on('SIGTERM',()=>server.close());
