import React,{useRef,useState} from 'react';
import {securityAreas} from './security-areas.js';
import {AreaArtwork} from './AreaArtwork.jsx';
import {Button,Icon,useApp} from './core.jsx';
import './course-showcase.css';
const copy={
 infraestrutura:{label:'Infraestrutura',title:'Técnicas e Infraestrutura',text:'Entenda como proteger redes, sistemas e dispositivos.'},
 operacoes:{label:'Operações',title:'Operações e Resposta',text:'Conheça a prevenção, a análise e a resposta a incidentes.'},
 gestao:{label:'Gestão',title:'Gestão, Estratégia e Fator Humano',text:'Conecte segurança, processos e decisões das pessoas.'}
};
export default function CourseShowcase(){
 const {session,go}=useApp(),dialog=useRef(null),[selected,setSelected]=useState(null);
 const open=area=>{setSelected(area);dialog.current.showModal();};
 return <section id="cursos" className="course-showcase" aria-labelledby="course-showcase-heading"><div className="course-showcase-inner"><header className="course-showcase-heading"><span>CONHEÇA OS CURSOS</span><h2 id="course-showcase-heading">Três áreas para explorar</h2><p>Escolha por onde começar sua jornada em segurança digital.</p></header><div className="course-showcase-grid">{securityAreas.map((area,i)=><article className={'course-showcase-card '+area.id} key={area.id}><div className="course-showcase-art"><AreaArtwork kind={area.id}/></div><div className="course-showcase-body"><p className="course-showcase-label">{String(i+1).padStart(2,'0')} / {copy[area.id].label}</p><h3>{copy[area.id].title}</h3><p className="course-showcase-description">{copy[area.id].text}</p><ul>{area.topics.map(topic=><li key={topic.title}><Icon name={topic.icon} size={21}/><span>{topic.title}</span></li>)}</ul><footer><strong>{area.topics.length} assuntos</strong><Button onClick={()=>open(area)} aria-label={'Conhecer '+copy[area.id].title}>Conhecer esta área <Icon name="right" size={17}/></Button></footer></div></article>)}</div></div><dialog ref={dialog} className="course-showcase-dialog" aria-labelledby="course-detail-heading" onClick={e=>{if(e.target===e.currentTarget)dialog.current.close();}}>{selected&&<><button className="course-dialog-close" aria-label="Fechar detalhes da área" onClick={()=>dialog.current.close()}>×</button><p className="eyebrow">CONHEÇA ESTA ÁREA</p><h2 id="course-detail-heading">{copy[selected.id].title}</h2><p>{selected.description}</p><div className="course-dialog-topics">{selected.topics.map(topic=><section key={topic.title}><h3><Icon name={topic.icon} size={20}/>{topic.title}</h3><p>{topic.description}</p></section>)}</div><p className="course-dialog-note">Leituras e atividades fazem parte da conclusão dos cursos. Vídeos e laboratórios são opcionais; os conteúdos ainda não publicados ficam sinalizados como em preparação.</p><Button onClick={()=>{dialog.current.close();go(session?'conhecer/'+selected.id:'acesso');}}>{session?'Explorar esta área':'Acessar plataforma'}</Button></>}</dialog></section>;
}
