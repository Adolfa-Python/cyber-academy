import React, {useState, useRef, useEffect} from "react";
import {useApp, Back, Title, Button, Icon} from "./core.jsx";

export function Campus() {
  const {go}=useApp();
  return <section className="study-paper"><Icon name="lock" size={36}/><Title title="Mapa Campus indisponível" description="O acesso ao Mapa Campus está bloqueado. Seu progresso salvo foi preservado."/><Button onClick={()=>go("modos")}>Voltar às áreas de estudo</Button></section>;
}
function CampusPlayer() {
  const {campusExit, ask} = useApp();
  const [running, setRunning] = useState(false), [status, setStatus] = useState("Carregando seu Campus…"), [error, setError] = useState(false);
  const frame = useRef(null), ready = useRef(false), waiting = useRef(null), exiting = useRef(null);
  function settle(value) { const item = waiting.current; if (item) { clearTimeout(item.timer); waiting.current = null; item.resolve(value); } }
  function requestExit() {
    if (exiting.current) return exiting.current;
    exiting.current = (async () => {
      if (!ready.current) {setRunning(false); return true;}
      const result = new Promise(resolve => { waiting.current = {resolve, timer: setTimeout(() => settle(false), 12000)}; });
      frame.current?.contentWindow.postMessage({type: "cyber-campus:save-and-exit"}, location.origin);
      if (await result) return true;
      const leave = await ask("Sair sem salvar as últimas alterações?", "Não foi possível confirmar o salvamento. Você pode cancelar e tentar novamente. Se sair agora, as alterações ainda não salvas serão perdidas.", "Sair sem salvar");
      if (leave) {ready.current = false; campusExit.current = null; setRunning(false);}
      return leave;
    })().finally(() => {exiting.current = null;});
    return exiting.current;
  }
  useEffect(() => { campusExit.current = running ? requestExit : null; return () => {campusExit.current = null; settle(false);}; }, [running]);
  useEffect(() => {
    const receive = event => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if (data?.type === "cyber-campus:ready") {ready.current = true; setStatus("Campus pronto para explorar");}
      if (data?.type === "cyber-campus:saving") setStatus("Salvando progresso…");
      if (data?.type === "cyber-campus:saved") {setStatus("Progresso salvo na sua conta"); setError(false);}
      if (["cyber-campus:error", "cyber-campus:save-error"].includes(data?.type)) {setStatus(data.message); setError(true); settle(false);}
      if (data?.type === "cyber-campus:exit") {ready.current = false; campusExit.current = null; settle(true); setRunning(false); setStatus("Seu progresso está salvo. Continue de onde parou.");}
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  if (running) return <section className="campus-player">
    <div className="campus-toolbar"><div><h1>Mapa Campus</h1><p role="status" className={error ? "campus-save-error" : ""}>{status}</p></div><div className="actions"><Button kind="secondary" onClick={() => frame.current?.requestFullscreen?.()}>Tela cheia</Button><Button onClick={requestExit}>{ready.current ? "Salvar e voltar" : "Voltar"}</Button></div></div>
    <iframe ref={frame} title="Cyber Academy — Campus e cidades temáticas" src={"/campus/index.html"} allow="fullscreen; autoplay" allowFullScreen />
    <p className="campus-controls">WASD ou setas: mover · E: interagir · M: mapa · J: missões · Esc: pausar</p>
  </section>;
  return <>
    <Back to="modos">Trocar de experiência</Back>
    <Title title="Mapa Campus" description="Explore, investigue e pratique. Uma experiência independente dos módulos." />
    <div className="campus-entry"><div><span className="eyebrow">OPERAÇÃO CONEXÕES</span><h2>Sua próxima investigação começa aqui</h2><p>Explore o Campus e as cidades temáticas em uma campanha de 30 etapas. Converse com personagens, reúna pistas e enfrente situações de segurança digital.</p><p>Seu progresso é salvo na sua conta. As missões do Campus são independentes dos níveis dos módulos.</p></div><Button icon="right" onClick={() => {setError(false); setStatus("Carregando seu Campus…"); setRunning(true);}}>Entrar no Campus</Button></div>
    <img className="campus-large" src="/assets/campus.png" alt="Campus em pixel art, com prédios, caminhos e espaços para explorar" />
    <div className="notice"><Icon name="map" size={25} /><p>Na primeira visita, escolha seu personagem. Use o teclado para explorar e o menu de pausa para consultar os controles.</p></div>
  </>;
}
