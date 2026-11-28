import test from 'node:test';
import assert from 'node:assert/strict';
import {createPractice} from '../src/practice-api.js';
test('demo login, reload, export, logout and delete preserve isolation',async()=>{
 const values=new Map([['unrelated','keep']]);const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 let api=createPractice(storage);const call=async(p,b)=>{const r=await api(p,b,b!==undefined);assert.equal(r.status,200);return r.json();};
 await call('/login',{role:'technologist'});await call('/tech/enrollment',{plan:'senior'});
 await call('/logout',{});api=createPractice(storage);await call('/login',{role:'technologist'});
 assert.equal((await call('/session')).user.enrollment.plan,'senior');
 assert.ok((await call('/account/export')).data.techEnrollment);
 assert.equal((await api('/campus')).status,403);
 await call('/account/delete',{confirmation:'EXCLUIR'});assert.equal((await call('/session')).user,null);assert.equal(values.get('unrelated'),'keep');
});
test('server blocks API and Campus, serves only built public files',async()=>{
 process.env.NODE_ENV='test';const {server}=await import('../demo-server.mjs');await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const base='http://127.0.0.1:'+server.address().port;for(const route of ['/api/session','/campus/game.html','/campus%2Fgame.wasm'])assert.equal((await fetch(base+route)).status,403);
 assert.equal((await fetch(base+'/package.json')).status,404);assert.equal((await fetch(base+'/healthz')).status,200);assert.equal((await fetch(base+'/')).status,200);
 }finally{await new Promise(r=>server.close(r));}
});
