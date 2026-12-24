import React,{useState,useEffect,useRef} from 'react';
import {IconDownload,IconCheck} from '@tabler/icons-react';

const areas={
 infraestrutura:['Técnicas e Infraestrutura','segurança de redes, nuvem, aplicações, endpoints e dispositivos de IoT.'],
 operacoes:['Operações e Resposta','segurança ofensiva e defensiva, resposta a incidentes e computação forense.'],
 gestao:['Gestão, Estratégia e Fator Humano','governança, risco e conformidade, gestão de identidades e acessos e conscientização digital.']
};
const clean=value=>value.trim().replace(/\s+/g,' ');
async function draw(canvas,name,area,date){
 const logo=new Image();
 logo.src='/brand/cyber-academy-mark.svg';
 await Promise.all([logo.decode(),...([400,600,800].map(w=>document.fonts.load(w+' 24px Inter','Conclusão')))]);
 const c=canvas.getContext('2d');
 c.setTransform(3,0,0,3,0,0);
 const navy='#123853',blue='#0968ac',gray='#48647b';
 function text(value,x,y,size,weight=400,color=navy,max=710){
  c.font=weight+' '+size+'px Inter, sans-serif';
  c.fillStyle=color;
  c.fillText(value,x,y,max);
 }
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
 box(0,0,1122,794,'#f6fbff');
 box(30,30,1062,734,'white');
 box(922,30,170,734,navy);
 c.save();
 c.beginPath();c.rect(922,30,170,734);c.clip();
 c.strokeStyle='#397599';c.lineWidth=1;
 for(const cy of [30,780])for(let r=100;r<465;r+=14){
  c.beginPath();c.arc(1162,cy,r,0,Math.PI*2);c.stroke();
 }
 c.restore();
 c.strokeStyle='#a9cfe6';c.strokeRect(30,30,1062,734);
 for(const [r,color] of [[111,'white'],[105,'#60bdf6'],[96,'white']]){
  c.beginPath();c.arc(922,395,r,0,2*Math.PI);c.fillStyle=color;c.fill();
 }
 c.save();c.setLineDash([4,5]);c.beginPath();c.arc(922,395,86,0,2*Math.PI);c.stroke();c.restore();
 c.drawImage(logo,872,339,100,112);
 c.drawImage(logo,92,86,49,55);
 text('cyber',150,116,29,800);
 text('academy',150+c.measureText('cyber').width,116,29);
 text('A P R E N D A   P A R A   S E   P R O T E G E R',151,136,8,600);
 text('Certificado de conclusão',92,262,53,800);
 text('A Cyber Academy certifica que',92,319,19,400,gray);
 text(name||'Nome completo',92,379,43,800,blue,675);
 text('concluiu o curso da área de',92,430,19,400,gray);
 text(area[0],92,475,28,800);
 c.font='400 19px Inter';
 let line='',y=527;
 for(const word of ('com aprovação na Prova Final sobre '+area[1]).split(' ')){
  if(c.measureText(line+word).width>650){text(line,92,y,19,400,gray);y+=30;line='';}
  line+=word+' ';
 }
 text(line,92,y,19,400,gray);
 text('DATA DE CONCLUSÃO',92,675,12,600,gray);
 text(date.toLocaleDateString('pt-BR',{dateStyle:'long'}),92,705,16,600);
 text('MODELO DEMONSTRATIVO',420,675,12,600,gray);
 text('Sem validade oficial',420,705,16,600);
}

export default function Certificate({unit,date}){
 const [input,setInput]=useState(''),[ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const canvas=useRef(null),area=areas[unit.area],name=clean(input);
 const valid=/\p{L}/u.test(name);
 useEffect(()=>{
  let active=true;
  setReady(false);setError('');
  const timer=setTimeout(async()=>{
   try{
    const buffer=document.createElement('canvas');
    buffer.width=3366;buffer.height=2382;
    await draw(buffer,name,area,new Date(date));
    if(active){canvas.current.getContext('2d').drawImage(buffer,0,0);setReady(true);}
   }catch{if(active)setError('Não foi possível gerar a prévia. Recarregue a página.');}
  },140);
  return ()=>{active=false;clearTimeout(timer);};
 },[name,area,date]);
 async function download(){
  if(!valid||busy||!ready)return;
  setBusy(true);setError('');
  try{
   const {PDFDocument,PageSizes}=await import('pdf-lib');
   const pdf=await PDFDocument.create();
   pdf.setTitle('Certificado de conclusão · '+area[0]);pdf.setAuthor('Cyber Academy');
   const page=pdf.addPage([...PageSizes.A4].reverse());
   const image=await pdf.embedJpg(canvas.current.toDataURL('image/jpeg',0.96));
   page.drawImage(image,{x:0,y:0,...page.getSize()});
   const href=URL.createObjectURL(new Blob([await pdf.save()],{type:'application/pdf'}));
   const a=document.createElement('a');a.href=href;a.download='Cyber-Academy-'+unit.area+'.pdf';
   document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(href),60000);
  }catch{setError('Não foi possível baixar o PDF. Tente novamente.');}
  finally{setBusy(false);}
 }
 return <section className="cert-card" aria-label="Certificado da área">
  <div><b><IconCheck size={15}/> PROVA FINAL CONCLUÍDA</b>
   <h2>Seu certificado está pronto!</h2>
   <p>Informe o nome que vai aparecer no certificado de {area[0]}.</p>
   <label>Nome completo<input maxLength={100} autoComplete="name" disabled={busy} value={input} placeholder="Digite seu nome completo" onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();download();}}}/></label>
   <button type="button" disabled={!valid||!ready||busy} onClick={download}><IconDownload size={19}/>{busy?'Gerando PDF…':'Baixar certificado em PDF'}</button>
   {error&&<p role="alert">{error}</p>}
  </div>
  <figure><canvas ref={canvas} width="3366" height="2382" aria-label={'Prévia do certificado de '+area[0]+' para '+name}/><figcaption>Modelo demonstrativo · Sem validade oficial</figcaption></figure>
 </section>;
}
