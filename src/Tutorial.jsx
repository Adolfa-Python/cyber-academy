import React, {useEffect, useRef, useState} from 'react';
import {IconCompass, IconX, IconArrowLeft, IconArrowRight, IconCheck} from '@tabler/icons-react';
import './tutorial.css';

const steps = [
  {label:'Primeiros passos', title:'Seu caminho começa aqui.', intro:'Conheça a Cyber Academy no seu ritmo. Este guia explica os principais recursos sem tirar você da página atual.', items:[['Entre na plataforma','Na apresentação, clique em “Acessar plataforma”. Use “Entrar” se já tem cadastro ou “Criar conta” para começar.'],['Crie sua conta','Informe apenas e-mail, senha e confirmação da senha. Depois de criar a conta, conheça as três áreas disponíveis.'],['Volte quando precisar','A bússola fica no canto inferior direito. Clique nela para abrir este tutorial novamente.']], tip:'Você pode pular direto para qualquer assunto pelo menu deste guia.'},
  {label:'Planos e áreas', title:'Escolha o que quer aprender.', intro:'Abra uma área para conhecer seus temas e como ela funciona. Clique em “Quero participar” para escolher seu plano. Não é preciso concluir missões para conhecer as áreas.', items:[['Nível Júnior','Escolha uma das três áreas para estudar.'],['Nível Pleno','Tenha acesso às três áreas de estudo.'],['Nível Sênior','Acesse todas as áreas e as oficinas práticas avançadas disponíveis.']], tip:'Os planos atuais são de prática, sem cobrança. A IA educativa ainda não está conectada e aparece como pendente.'},
  {label:'Meus cursos', title:'Encontre sua próxima aula.', intro:'Na tela de áreas, abra “Meus cursos” para explorar as 11 especialidades e acompanhar seus estudos.', items:[['Escolha um tema','Procure um curso ou explore as áreas. O acesso depende do plano que você escolheu.'],['Confira o conteúdo','Abra o curso para ver sua estrutura e os itens disponíveis. Conteúdos futuros aparecem como não publicados.'],['Continue de onde parou','Use a opção de retomar o estudo e consulte o progresso dos itens concluídos.']], tip:'Na tela de áreas, “Laboratórios” reúne os modelos de prática. “Modo Disciplina” e “Mapa Campus” continuam como experiências separadas dos cursos.'},
  {label:'Tela de estudo', title:'Organize seu espaço de estudo.', intro:'O conteúdo fica no centro, a trilha à esquerda e o material de apoio à direita.', items:[['Navegue pela trilha','Selecione uma leitura ou atividade no painel esquerdo. Use as setas para recolher ou reabrir cada painel.'],['Leia, pratique e revise','Estude o conteúdo e responda às atividades. Confira as explicações para entender suas escolhas.'],['Guarde suas anotações','Abra “Anotações” no painel direito e salve o que escreveu antes de sair. Recolher o painel não apaga o texto em edição.']], tip:'Os espaços de vídeo aguardam conteúdo. Um vídeo indisponível não conta como aula concluída.'},
  {label:'Modo Disciplina', title:'Aprenda com situações do dia a dia.', intro:'Pratique phishing por e-mail, SMS, HTTPS, QR Code, redes sociais e ligações suspeitas.', items:[['Escolha um nível','Os níveis 1 e 2 são fáceis, 3 e 4 médios, 5 e 6 difíceis. Os Coringas 7 e 8 misturam dificuldades e são opcionais.'],['Responda e confira','Cada nível usa 10 situações e exige pelo menos 80% de acertos. Leia as explicações e abra a revisão abaixo do resultado.'],['Avance ou tente de novo','Conclua os seis níveis principais para liberar o próximo módulo. Novas tentativas priorizam situações inéditas; se acabarem, há revisão e repetição embaralhada.']], tip:'Sair ou recarregar abandona a rodada em andamento. O progresso já concluído é preservado.'},
  {label:'Mapa Campus', title:'Explore, converse e investigue.', intro:'Abra o atalho “Mapa Campus” e clique em “Entrar no Campus”. As missões têm progresso independente dos módulos.', items:[['Movimente-se','Use WASD ou as setas do teclado. Aproxime-se de personagens e objetos e pressione E para interagir.'],['Acompanhe sua missão','Pressione M para abrir o mapa, J para consultar as missões e Esc para pausar.'],['Encerre com segurança','Use “Salvar e voltar” na barra do Campus e aguarde a confirmação do salvamento.']], tip:'Em tela cheia, saia dela para acessar a bússola do site. Pause o jogo antes de consultar o guia.'},
  {label:'Conta e progresso', title:'Cuide da sua jornada.', intro:'Abra “Minha conta” para consultar e gerenciar seus dados da Cyber Academy.', items:[['Retome seus estudos','Seu progresso fica vinculado à sua conta. Entre com a mesma identificação para continuar em outro dispositivo.'],['Guarde uma cópia','Use a exportação de dados. Se tiver progresso da versão local antiga, confira as informações antes de confirmar sua importação.'],['Exclua apenas se quiser','A exclusão exige confirmação e remove o cadastro e o progresso da Cyber Academy. Ela não exclui sua conta ChatGPT.']], tip:'Tudo pronto! Feche o guia para continuar na mesma tela. A bússola estará aqui quando precisar.'}
];

export function Tutorial() {
  const [open,setOpen]=useState(false);
  const [step,setStep]=useState(0);
  const dialog=useRef(null), trigger=useRef(null), closeButton=useRef(null), body=useRef(null);
  const current=steps[step];
  useEffect(()=>{
    if(!open) return;
    const element=dialog.current, previousOverflow=document.body.style.overflow;
    element.showModal();
    document.body.style.overflow='hidden';
    closeButton.current?.focus();
    return ()=>{element.close();document.body.style.overflow=previousOverflow;trigger.current?.focus();};
  },[open]);
  const choose=index=>{setStep(index);body.current?.scrollTo({top:0});};
  return <>
    <button ref={trigger} className="tutorial-trigger" type="button" aria-label="Abrir tutorial de uso" aria-haspopup="dialog" aria-expanded={open} aria-controls="academy-tutorial" onClick={()=>{setStep(0);setOpen(true);}}>
      <IconCompass size={24} aria-hidden="true"/><span>Tutorial</span>
    </button>
    <dialog ref={dialog} id="academy-tutorial" className="tutorial-dialog" aria-labelledby="tutorial-title" onCancel={event=>{event.preventDefault();setOpen(false);}}>
      {open&&<>
        <header className="tutorial-header"><div><span className="tutorial-emblem"><IconCompass size={25}/></span><div><span className="tutorial-eyebrow">GUIA DA PLATAFORMA</span><h2 id="tutorial-title">Como usar a Cyber Academy</h2></div></div><button ref={closeButton} type="button" className="tutorial-close" aria-label="Fechar tutorial" onClick={()=>setOpen(false)}><IconX size={22}/></button></header>
        <div className="tutorial-layout">
          <nav className="tutorial-nav" aria-label="Assuntos do tutorial">{steps.map((item,index)=><button type="button" key={item.label} aria-current={step===index?'step':undefined} onClick={()=>choose(index)}><span>{String(index+1).padStart(2,'0')}</span>{item.label}</button>)}</nav>
          <div className="tutorial-body" ref={body}>
            <div className="tutorial-step" aria-live="polite" aria-atomic="true"><span className="tutorial-eyebrow">PASSO {step+1} DE {steps.length}</span><h3>{current.title}</h3><p>{current.intro}</p><ol>{current.items.map(([title,text],index)=><li key={title}><span className="tutorial-number">{index+1}</span><div><h4>{title}</h4><p>{text}</p></div></li>)}</ol><aside className="tutorial-tip"><IconCompass size={21} aria-hidden="true"/><p>{current.tip}</p></aside></div>
          </div>
        </div>
        <footer className="tutorial-footer"><span>Explore no seu ritmo.</span><div><button type="button" className="tutorial-back" disabled={step===0} onClick={()=>choose(step-1)}><IconArrowLeft size={18}/>Anterior</button>{step<steps.length-1?<button type="button" className="tutorial-next" onClick={()=>choose(step+1)}>Próximo<IconArrowRight size={18}/></button>:<button type="button" className="tutorial-next" onClick={()=>setOpen(false)}>Concluir tutorial<IconCheck size={18}/></button>}</div></footer>
      </>}
    </dialog>
  </>;
}
