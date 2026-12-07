import {SplitText} from './components/TextEffects.jsx';
import StudyHub from './StudyHub.jsx';
import React,{useEffect,useRef,useState} from 'react';
import {hasArea,planFor} from './tech-content.js';
import {useApp,Logo,Icon,Button} from './core.jsx';
import {securityAreas} from './security-areas.js';
import {AreaArtwork} from './AreaArtwork.jsx';
import './areas.css';

const presentation={
 infraestrutura:{label:'Infraestrutura',short:'Técnicas e Infraestrutura',headline:'Tecnologia que protege.',summary:'Redes, nuvem, aplicações, dispositivos e IoT.',intro:'Entenda como proteger redes, aplicações e os ambientes que conectam tudo.',outcomes:['Reconhecer riscos em redes e dispositivos','Revisar permissões em ambientes de nuvem','Entender falhas em aplicações','Escolher controles adequados ao cenário']},
 operacoes:{label:'Operações',short:'Operações e Resposta',headline:'Investigue. Defenda. Responda.',summary:'Segurança ofensiva, defensiva e investigação digital.',intro:'Aprenda a interpretar sinais, investigar incidentes e tomar decisões de defesa.',outcomes:['Entender o escopo de testes de segurança autorizados','Analisar alertas e priorizar a resposta','Relacionar registros e evidências de um incidente','Preservar evidências e reconhecer limites da investigação']},
 gestao:{label:'Gestão',short:'Gestão, Estratégia e Humana',headline:'Segurança também é humana.',summary:'Governança, identidade e conscientização.',intro:'Conecte pessoas, processos e decisões para construir uma cultura de segurança.',outcomes:['Relacionar riscos e controles à organização','Aplicar o princípio do privilégio mínimo','Reconhecer abordagens de engenharia social','Escolher ações que fortaleçam a cultura de segurança']}
};
const sections=[['visao','Visão geral'],['objetivos','O que você vai aprender'],['conteudos','Conteúdos'],['funcionamento','Como funciona']];
export function Modes({areaId}) {
 const {session,go,logout}=useApp();
 const area=securityAreas.find(item=>item.id===areaId),copy=area&&presentation[area.id];
 const [activeSection,setActiveSection]=useState('visao');
 const root=useRef(null);
 useEffect(()=>{setActiveSection('visao');},[areaId]);
 const scrollTo=id=>{const target=root.current?.querySelector(`[data-section="${id}"]`);target?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});target?.focus({preventScroll:true});setActiveSection(id);};
 const enrolled=area&&hasArea(session.enrollment,area.id);
 const join=()=>go((enrolled?'areas/':'planos/')+area.id);
 const joinLabel=enrolled?'Acessar meus estudos':'Quero participar';
 return <div className="area-discovery" ref={root}>
  <header className="discovery-header"><button className="brand-button" onClick={()=>go('')} aria-label="Cyber Academy — apresentação"><Logo/></button><nav aria-label="Navegação de estudos"><button aria-current="page" onClick={()=>go('modos')}>Áreas</button><button onClick={()=>go('cursos')}>Meus cursos</button><button onClick={()=>go('laboratorios')}>Laboratórios</button></nav><div className="discovery-account"><Button kind="secondary" onClick={()=>go('conta')}><Icon name="user"/>Minha conta</Button><Button kind="ghost" onClick={logout}>Sair</Button></div></header>
  <main id="main" className="discovery-main">
   {!area?<>
    <section className="discovery-hero"><div className="discovery-hero-copy"><p className="eyebrow">APRENDA PARA SE PROTEGER</p><h1>Seu próximo passo<br/>começa com uma escolha.</h1><p>Conheça as áreas de segurança e encontre o que você quer aprender.</p><div className="discovery-hero-facts"><span><Icon name="layers"/>3 áreas de estudo</span><span><Icon name="grid"/>11 temas para explorar</span></div></div><div className="discovery-hero-art"><AreaArtwork hero/></div></section>
    <StudyHub/><section aria-labelledby="areas-heading" className="discovery-catalog"><div className="discovery-section-heading"><h2 id="areas-heading"><SplitText text="Explore nossas áreas"/></h2><p>Abra uma área para conhecer os temas e como funciona.</p></div><div className="discovery-cards">{securityAreas.map((item,index)=>{const c=presentation[item.id];return <article className={'discovery-card '+item.id} key={item.id}><div className="discovery-card-art"><AreaArtwork kind={item.id}/></div><div className="discovery-card-body"><p className="eyebrow">{String(index+1).padStart(2,'0')} / {c.label}</p><h3><SplitText text={c.headline}/></h3><p className="discovery-card-title">{c.short}</p><p>{c.summary}</p><div className="discovery-card-footer"><span>{item.topics.length} temas</span><Button onClick={()=>go('conhecer/'+item.id)} aria-label={'Conhecer área: '+c.short}>Conhecer área<Icon name="right" size={18}/></Button></div></div></article>;})}</div></section>
    <section className="discovery-shortcuts" aria-labelledby="other-heading"><h2 id="other-heading">Outras formas de aprender</h2><div><button disabled aria-label="Mapa Campus indisponível"><Icon name="map" size={34}/><span><strong>Mapa Campus</strong><small>Acesso indisponível.</small></span><Icon name="right"/></button><button onClick={()=>go('inicio')}><Icon name="book" size={34}/><span><strong>Modo Disciplina</strong><small>Pratique situações do dia a dia.</small></span><Icon name="right"/></button></div></section>
    {session.enrollment&&<div className="discovery-plan"><span>Seu plano: <strong>{planFor(session.enrollment.plan)?.name}</strong></span><Button kind="ghost" onClick={()=>go('planos')}>Alterar plano</Button></div>}
   </>:<>
    <nav className="discovery-breadcrumb" aria-label="Caminho da página"><button onClick={()=>go('modos')}>Áreas</button><span aria-hidden="true">/</span><span>{copy.short}</span></nav>
    <section className={'discovery-hero detail-hero '+area.id} data-section="visao" tabIndex={-1}><div className="discovery-hero-copy"><p className="eyebrow">{copy.label} · CONHEÇA SUA ÁREA</p><h1><SplitText key={area.id} text={area.title}/></h1><p>{copy.intro}</p><div className="discovery-hero-actions"><Button onClick={join}>{joinLabel}<Icon name="right" size={19}/></Button><button className="discovery-text-link" onClick={()=>scrollTo('conteudos')}>Conhecer os conteúdos<Icon name="down" size={18}/></button></div><small>{enrolled?'Esta área está incluída no seu plano.':'Você escolherá seu plano na próxima etapa.'}</small></div><div className="discovery-hero-art"><AreaArtwork kind={area.id}/></div></section>
    <div className="discovery-facts"><span><Icon name="layers"/>{area.topics.length} temas de estudo</span><span><Icon name="book"/>Leituras e atividades</span><span><Icon name="code"/>Práticas conforme o plano</span><span><Icon name="clock"/>No seu ritmo</span></div>
    <nav className="discovery-sections" aria-label="Seções da área">{sections.map(([id,label])=><button key={id} aria-current={activeSection===id?'location':undefined} onClick={()=>scrollTo(id)}>{label}</button>)}</nav>
    <div className="discovery-detail-layout"><div><section className="discovery-outcomes" data-section="objetivos" tabIndex={-1}><h2>O que você vai aprender</h2><ul>{copy.outcomes.map(text=><li key={text}><span><Icon name="check"/></span>{text}</li>)}</ul></section>
    <section className="discovery-curriculum" data-section="conteudos" tabIndex={-1}><h2>Conteúdos da área</h2><p>Conheça os temas antes de escolher seu plano.</p><div key={area.id}>{area.topics.map((topic,index)=><details key={topic.title} open={index===0}><summary><span className="discovery-topic-number">{String(index+1).padStart(2,'0')}</span><h3>{topic.title}</h3><Icon name="down" size={21}/></summary><div className="discovery-topic-body"><p>{topic.description}</p><div className="discovery-format-tags"><span><Icon name="book" size={17}/>Leitura</span><span><Icon name="file" size={17}/>Atividade</span></div></div></details>)}</div></section></div>
    <aside className="discovery-how" data-section="funcionamento" tabIndex={-1}><h2>Da teoria à prática.</h2><div className="discovery-how-art"><AreaArtwork kind={area.id}/></div><ol>{[['Explore os conceitos','Entenda os fundamentos e como eles se aplicam na prática.'],['Teste suas decisões','Aplique o que aprendeu em atividades e, conforme o plano, em laboratórios.'],['Revise as explicações','Retome os conteúdos sempre que precisar consolidar o aprendizado.']].map(([title,text],i)=><li key={title}><span>{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol><p className="discovery-video-note"><Icon name="video"/>Videoaulas em preparação.</p><p className="discovery-availability">A disponibilidade de laboratórios varia por plano. A IA educativa ainda aguarda integração.</p></aside></div>
    <section className="discovery-join"><div><h2>{enrolled?'Vamos continuar aprendendo?':'Encontrou sua área?'}</h2><p>{enrolled?'Acesse os conteúdos e continue de onde parou.':'Escolha como quer participar da Cyber Academy.'}</p></div><Button onClick={join}>{joinLabel}<Icon name="right"/></Button></section>
   </>}
  </main>
 </div>;
}
