import React,{useEffect,useState} from 'react';
import {learningProgress} from '../learning-guidance.js';
import {networkSources} from '../network-learning.js';

export function ModuleProgress({units,completed}){
 const progress=learningProgress(units,completed);
 return <div className="module-progress"><strong>{progress.completed} de {progress.total} etapas obrigatórias concluídas</strong><progress value={progress.completed} max={progress.total||1} aria-label="Etapas obrigatórias concluídas neste módulo"/><small>{progress.available} disponíveis{progress.pending>0?` · ${progress.pending} em preparação`:''}</small></div>;
}

// Scroll only the curriculum container, without moving the lesson or keyboard focus.
export function CurriculumPosition({unitId,collapsed,query}){
 useEffect(()=>{
  if(collapsed||query.trim())return;
  const frame=requestAnimationFrame(()=>{
   const panel=document.querySelector('.curriculum'),current=panel?.querySelector('button[aria-current="page"]');
   if(!current)return;
   const bounds=panel.getBoundingClientRect(),item=current.getBoundingClientRect();
   if(item.top<bounds.top+60)panel.scrollTop+=item.top-bounds.top-60;
   else if(item.bottom>Math.min(bounds.bottom,window.innerHeight)-24)panel.scrollTop+=item.bottom-Math.min(bounds.bottom,window.innerHeight)+24;
  });
  return()=>cancelAnimationFrame(frame);
 },[unitId,collapsed,query]);
 return null;
}

export function useReadingSection(unitId,isReading){
 const [active,setActive]=useState(0);
 useEffect(()=>{
  setActive(0);
  if(!isReading)return;
  let frame=0;
  const update=()=>{
   frame=0;
   const sections=[...document.querySelectorAll('.reading-paper > section[id]')];
   const line=Math.min(180,window.innerHeight*.3);
   let index=0;
   sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=line)index=i;});
   setActive(index);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  schedule();window.addEventListener('scroll',schedule,{passive:true,capture:true});window.addEventListener('resize',schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule,true);window.removeEventListener('resize',schedule);};
 },[unitId,isReading]);
 return active;
}

export function NetworkReadingVisual({step,index}){
 if(step===5&&index===0)return <div className="lesson-comparison" role="region" aria-label="Comparação dos controles de rede" tabIndex={0}><table><caption>Qual controle responde a cada necessidade?</caption><thead><tr><th scope="col">Controle</th><th scope="col">Função principal</th><th scope="col">Não substitui</th></tr></thead><tbody>{[
 ['Firewall','Permitir ou bloquear conexões','Autorização no aplicativo'],['Segmentação','Separar ambientes e limitar fluxos','Regras entre os segmentos'],['VPN','Proteger a comunicação entre pontos','Permissões de acesso'],['IDS','Sinalizar eventos suspeitos','Análise e resposta da equipe']
 ].map(row=><tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div>;
 if(step===6&&index===0)return <div className="lesson-comparison" role="region" aria-label="Política de exemplo da Clínica Aurora" tabIndex={0}><table><caption>Clínica Aurora · recorte fictício de uma política</caption><thead><tr><th scope="col">Origem</th><th scope="col">Destino e serviço</th><th scope="col">Decisão</th></tr></thead><tbody>{[
 ['Visitantes','Internet · HTTPS','Permitir'],['Visitantes','Prontuários · qualquer serviço','Bloquear'],['Recepção','Aplicativo · HTTPS','Permitir'],['Recepção','Banco · acesso direto','Bloquear'],['Internet','Portal público · HTTPS','Permitir'],['Internet','Painel administrativo','Bloquear']
 ].map((row,i)=><tr key={i}><th scope="row">{row[0]}</th><td>{row[1]}</td><td><span className={row[2]==='Permitir'?'flow-allow':'flow-block'}>{row[2]}</span></td></tr>)}</tbody></table></div>;
 if(step===6&&index===2)return <aside className="lesson-checkpoint" aria-label="Pergunta para reflexão"><strong>Antes de concluir</strong><p>Se a recepção consegue usar o aplicativo, isso prova que visitantes não conseguem acessar prontuários? Pense em um teste que confirme cada uma dessas condições.</p><details><summary>Conferir o raciocínio</summary><p>Não. São verificações distintas: uma confirma o acesso necessário; a outra confirma o bloqueio. Execute e registre as duas.</p></details></aside>;
 return null;
}

export function NetworkReferences(){return <details className="lesson-references"><summary>Referências para aprofundar</summary><ul>{networkSources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <span>(em inglês, nova aba)</span></a></li>)}</ul><p>Exemplos e questões da Cyber Academy são cenários didáticos fictícios.</p></details>;}
