import DidacticBlocks from './DidacticBlocks.jsx';
import ReadingGlossary from './ReadingGlossary.jsx';
import AppSecReadingVisual,{AppSecSpot} from './AppSecReadingVisual.jsx';
import React from 'react';
import {IconShieldCheck,IconCloud,IconCode,IconDevices,IconCpu,IconTarget,IconRadar,IconFingerprint,IconScale,IconKey,IconUsers,IconBulb,IconAlertTriangle,IconLock,IconDatabase,IconClock} from '@tabler/icons-react';
import {readingSections,isAvailable} from '../tech-content.js';
import {NetworkReadingVisual,NetworkReferences} from './LearningGuidance.jsx';
const icons={rede:IconShieldCheck,nuvem:IconCloud,appsec:IconCode,endpoint:IconDevices,iot:IconCpu,ofensiva:IconTarget,defensiva:IconRadar,incidentes:IconFingerprint,grc:IconScale,iam:IconKey,humano:IconUsers};
const contexts={rede:'Ao conectar visitantes e funcionários, uma organização precisa decidir quais sistemas cada grupo pode acessar.',nuvem:'Ao compartilhar documentos na nuvem, uma equipe precisa definir quem pode consultar, editar e administrar os arquivos.',appsec:'Um aplicativo precisa proteger as informações durante o desenvolvimento e também enquanto está em uso.',endpoint:'Computadores e celulares fazem parte da rotina de trabalho. Cada dispositivo precisa de cuidados e de um responsável.',iot:'Câmeras, sensores e outros dispositivos conectados também fazem parte do ambiente que precisa ser protegido.',ofensiva:'Antes de avaliar um sistema, uma equipe precisa combinar o escopo, os limites e as condições do teste autorizado.',defensiva:'Uma equipe recebe alertas de diferentes sistemas. Seu trabalho é entender os sinais e decidir o que investigar primeiro.',incidentes:'Diante de uma suspeita, a equipe precisa organizar a resposta, registrar os fatos e preservar as evidências.',grc:'Proteger uma organização exige prioridades claras, responsáveis e acompanhamento dos riscos.',iam:'Uma pessoa entra na equipe, muda de função e depois encerra seu vínculo. Os acessos precisam acompanhar essas mudanças.',humano:'Uma mensagem urgente chega durante o trabalho. Saber verificar o pedido e pedir ajuda faz parte da proteção.'};
function ReadingIllustration({topic}){const Symbol=icons[topic]||IconShieldCheck;return <div className="reading-illustration" aria-hidden="true"><div className="illustration-orbit"/><div className="illustration-screen"><div className="screen-dots"><i/><i/><i/></div><Symbol size={66} stroke={1.4}/></div><span className="illustration-shield"><IconShieldCheck size={36} stroke={1.7}/></span><div className="illustration-base"/></div>;}
function Paragraphs({text}){return String(text||'Conteúdo em preparação.').split(/\n\n/).map((p,i)=><p key={i} style={{whiteSpace:'pre-line'}}>{p}</p>);}
export default function ReadingExperience({unit}){
 const appsec=unit.topic?.id==='appsec'&&unit.step===2&&!unit.managed;
 const topic=unit.topic,enhanced=!unit.managed&&isAvailable(unit),foundation=false,question=unit.reviewQuestion;
 return <article className={'study-paper reading-paper editorial-reading natural-reading'+(!isAvailable(unit)?' reading-draft':'')}>
 {!isAvailable(unit)&&<p className="preparation-notice" role="status">Leitura em preparação. A estrutura está pronta; o conteúdo será publicado depois.</p>}
 {readingSections(unit).map((s,i)=><section id={'reading-section-'+i} tabIndex={-1} key={i}>
 {appsec&&[2,3].includes(i)&&<div className="appsec-side-spot"><AppSecSpot kind={i===3?'data':'process'}/></div>}<div className="reading-section-heading"><h2>{s.title}</h2></div>
 {enhanced&&i===0?<><div className="reading-introduction"><div><Paragraphs text={s.text}/>{foundation&&<p>{contexts[topic.id]}</p>}</div>{appsec?<AppSecSpot/>:<ReadingIllustration topic={topic.id}/>}</div>{foundation&&<aside className="reading-callout"><IconBulb size={22}/><div><strong>Imagine esta situação</strong><p>{question?.prompt||contexts[topic.id]}</p></div></aside>}</>:enhanced&&foundation&&i===4?<Paragraphs text={s.text}/>:<Paragraphs text={s.text}/>}
 {enhanced&&foundation&&i===1&&<aside className="reading-keyidea"><IconBulb size={20}/><p><strong>Conceito em foco</strong><br/>{topic.summary}</p></aside>}
 {enhanced&&foundation&&i===2&&<div className="reading-functions">{topic.sections.map((item,n)=>{const Symbol=[IconTarget,IconShieldCheck,IconRadar][n];return <div key={item.title}><Symbol size={23} stroke={1.6}/><strong>{item.title}</strong><p>{item.text.split(/(?<=[.!?])\s/)[0]}</p></div>;})}</div>}
 {enhanced&&foundation&&i===3&&<><div className="reading-pillars">{[[IconLock,'Confidencialidade','Acesso somente por quem tem autorização.'],[IconDatabase,'Integridade','Proteção contra alterações indevidas.'],[IconClock,'Disponibilidade','Informações e serviços acessíveis quando necessários.']].map(([Symbol,title,text])=><div key={title}><Symbol size={22}/><strong>{title}</strong><p>{text}</p></div>)}</div><aside className="reading-caution"><IconAlertTriangle size={22}/><p><strong>Atenção:</strong> os controles se complementam. Uma única ferramenta não elimina todos os riscos.</p></aside></>}
 {appsec&&<AppSecReadingVisual index={i}/>}
 {enhanced&&topic?.id==='rede'&&<NetworkReadingVisual step={unit.contentStep} index={i}/>}
 <DidacticBlocks blocks={s.blocks}/></section>)}
 {enhanced&&<ReadingGlossary topic={topic?.id}/>}
 {enhanced&&question?.explanation&&<aside className="reading-reflection"><IconBulb size={26}/><div><strong>Pratique com uma questão do curso</strong>
 <p>{question.prompt}</p>
 <ol type="A">{question.options.map((option,index)=><li key={index}>{option}</li>)}</ol>
 <details key={unit.id}><summary>Ver resposta comentada</summary>
 <strong>{String.fromCharCode(65+question.correct)} · {question.options[question.correct]}</strong>
 <p>{question.explanation}</p></details></div></aside>}
 {enhanced&&topic?.id==='rede'&&[5,6].includes(unit.contentStep)&&<NetworkReferences/>}
 </article>;
}
