import './editor.css';
import React,{useState} from 'react';
import {videoSource} from './editor-model.js';
export function LessonVideo({url,title,transcript}){
 const [started,setStarted]=useState(false),[failed,setFailed]=useState(false),source=videoSource(url);
 if(!source)return <p role="alert">O endereço do vídeo não é compatível.</p>;
 return <div className="lesson-video">{source.kind==='youtube'?!started?<div className="video-consent"><strong>{title}</strong><p>Ao carregar, o player do YouTube se conecta a um serviço externo.</p><button className="button primary" onClick={()=>setStarted(true)}>Carregar videoaula</button></div>:<iframe src={source.url} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<video controls preload="metadata" src={source.url} onError={()=>setFailed(true)} aria-label={title}/ >}{failed&&<p role="alert">Não foi possível carregar o arquivo. Verifique o link ou use a transcrição abaixo.</p>}{transcript&&<details className="video-transcript"><summary>Ler transcrição da videoaula</summary><p>{transcript}</p></details>}</div>;
}
