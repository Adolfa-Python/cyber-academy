import React,{useState} from 'react';
// Data-only blocks: never execute author HTML, scripts, commands or diagrams.
export default function DidacticBlocks({blocks=[]}){return blocks.map((b,i)=><DidacticBlock key={i} block={b}/>);}
function DidacticBlock({block:b}){
 const [choice,setChoice]=useState(null);
 if(b.type==='image'&&b.src&&b.alt)return <figure><img src={b.src} alt={b.alt} style={{maxWidth:'100%'}}/>{b.caption&&<figcaption>{b.caption}</figcaption>}</figure>;
 if(b.type==='table'&&b.rows?.length)return <div className="lesson-comparison" tabIndex={0} role="region" aria-label={b.title}><table><caption>{b.title}</caption><thead><tr>{b.headers.map((h,i)=><th scope="col" key={i}>{h}</th>)}</tr></thead><tbody>{b.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
 if(['flow','timeline','diagram'].includes(b.type)&&b.items?.length)return <figure><figcaption>{b.title}</figcaption><ol>{b.items.map((v,i)=><li key={i}>{v}</li>)}</ol></figure>;
 if(b.type==='code'&&b.text)return <figure><figcaption>{b.title}</figcaption><pre style={{overflowX:'auto'}}><code>{b.text}</code></pre></figure>;
 if(['check','simulation'].includes(b.type)&&b.options?.length)return <aside className="lesson-checkpoint"><strong>{b.title}</strong><p>{b.text}</p>{b.options.map((o,i)=><button type="button" aria-pressed={choice===i} key={i} onClick={()=>setChoice(i)}>{o}</button>)}{choice!==null&&<p role="status">{b.feedback?.[choice]||b.explanation}</p>}</aside>;
 if(b.type==='lab'&&/^#\/areas\/[a-z]+\/[a-z0-9-]+$/.test(b.href||''))return <p><a href={b.href}>{b.title}</a></p>;
 if(b.text)return <aside className={b.type==='warning'?'reading-caution':'lesson-checkpoint'}><div><strong>{b.title}</strong><p style={{whiteSpace:'pre-line'}}>{b.text}</p></div></aside>;
 return null;
}
