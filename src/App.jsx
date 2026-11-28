import {DemoAccess,DemoAccount,DemoUnavailable} from './Demo.jsx';
import {AccountAccess} from './AccountAccess.jsx';
import LabCatalog from './LabCatalog.jsx';
import CourseCatalog from './CourseCatalog.jsx';
import {Tutorial} from './Tutorial.jsx';
import {Enrollment} from './Plans.jsx';
import './academy.css';
import {profileFor} from './profiles.js';
import {Modes} from './Modes.jsx';
import {Registration} from './Registration.jsx';
import {BootSplash, INTRO_DURATION} from "./BootSplash.jsx";
import {Account} from "./Account.jsx";
import {Landing} from "./Landing.jsx";
import {DesignSketches} from "./DesignSketches.jsx";
import {ShimmerButton} from "./components/ShimmerButton.jsx";
import { Campus } from "./Campus.jsx";
import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import {
  Context,
  useApp,
  api,
  setCsrf,
  Logo,
  Icon,
  Button,
  Avatar,
  Title,
  Back,
  Field,
  PasswordField,
  ErrorText,
  Loading,
  Dialog,
  Empty,
} from "./core.jsx";
import {
  Dashboard,
  Modules,
  Levels,
  Preparation,
  Round,
  Results,
  History,
  Completion,
  SeenReview,
} from "./Learning.jsx";
import { MyClass, Classes, ClassRoster, StudentDetail } from "./Classroom.jsx";
const ContentEditor=lazy(()=>import('./ContentEditor.jsx'));
const TechAcademy=lazy(()=>import('./TechAcademy.jsx'));
const learningRoutes = ["inicio", "modulos", "niveis", "preparar", "rodada", "resultado", "historico", "conclusao", "revisao", "campus"];
const current = () =>
  location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
export function App() {
  const [introDone, setIntroDone] = useState(false),
    [wasDeleted, setWasDeleted] = useState(false),
    [route, setRoute] = useState(current),
    [session, setSession] = useState(undefined),
    [identity, setIdentity] = useState(null),
    [catalog, setCatalog] = useState([]),
    [progress, setProgress] = useState(null),
    [error, setError] = useState(null),
    [confirm, setConfirm] = useState(null),
    [recoveryAvailable, setRecoveryAvailable] = useState(false);
  const campusExit = useRef(null),
    studyExit = useRef(null),
    active = useRef(null),
    routeRef = useRef(route),
    busyNav = useRef(false);
  const ask = (title, body, action = "Confirmar") =>
    new Promise((resolve) => setConfirm({ title, body, action, resolve }));
  const refresh = async () => {
    const p = await api("/progress");
    setProgress(p);
    return p;
  };
  const go = async (to = "") => {
    const parts = to.split("/").filter(Boolean);
    if (studyExit.current && !(await studyExit.current())) return;
    if (campusExit.current && !(await campusExit.current())) return;
    if (active.current && to !== "rodada/" + active.current) {
      if (
        !(await ask(
          "Sair da rodada?",
          "O progresso desta rodada será perdido. Os níveis concluídos continuarão salvos.",
          "Sair da rodada",
        ))
      )
        return;
      try {
        await api("/rounds/" + active.current + "/abandon", {});
        active.current = null;
        await refresh();
      } catch (e) {
        setError(e);
        return;
      }
    }
    busyNav.current = true;
    location.hash = "/" + to;
    setRoute(parts);
    routeRef.current = parts;
    window.scrollTo(0, 0);
    setTimeout(() => {
      busyNav.current = false;
    }, 0);
  };
  const accountDeleted = () => {
    active.current=null;campusExit.current=null;studyExit.current=null;setSession(null);setCsrf("new-account");setProgress(null);setWasDeleted(true);go("conta-excluida");
  };
  const login = (s, destination = "modos") => {
    setWasDeleted(false);
    setRecoveryAvailable(!!s.recoveryAvailable);
    setCsrf(s.csrf);
    setSession(s.user);
    setProgress(null);
    go(destination);
  };
  const logout = async () => {
    try {
      if (studyExit.current && !(await studyExit.current())) return;
    if (campusExit.current && !(await campusExit.current())) return;
      if (active.current) {
        if (
          !(await ask(
            "Sair da rodada?",
            "A rodada será reiniciada. Os níveis concluídos continuam salvos.",
            "Sair",
          ))
        )
          return;
        await api("/rounds/" + active.current + "/abandon", {});
        active.current = null;
      }
      await api("/logout", {});
      setSession(null);
      setCsrf(null);
      setProgress(null);
      setIdentity(null);setCsrf("new-account");go("acesso");
    } catch (e) {
      setError(e);
    }
  };
  useEffect(() => {
    const timer=setTimeout(()=>setIntroDone(true),INTRO_DURATION);return ()=>clearTimeout(timer);
  }, []);
  useEffect(() => {
    api("/session")
      .then(async (s) => {
        setIdentity(s.identity);
        setCsrf(s.csrf);
        if(s.user) await api("/session/start",{});
        setSession(s.user);
        setCsrf(s.csrf);
        setRecoveryAvailable(s.recoveryAvailable);
      })
      .catch(setError);
    api("/catalog")
      .then((s) => setCatalog(s.modules))
      .catch(setError);
  }, []);
  useEffect(() => {
    if (["student", "technologist"].includes(session?.role)) refresh().catch(setError);
  }, [session]);
  useEffect(() => {
    const handler = async () => {
      if (busyNav.current) return;
      const target = current().join("/");
      if (studyExit.current || campusExit.current || (active.current && target !== "rodada/" + active.current)) {
        history.replaceState(null, "", "#/" + routeRef.current.join("/"));
        await go(target);
      } else {
        const next = current();
        setRoute(next);
        routeRef.current = next;
        window.scrollTo(0, 0);
      }
    };
    const leave = (e) => {
      if (active.current || campusExit.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("hashchange", handler);
    window.addEventListener("beforeunload", leave);
    return () => {
      window.removeEventListener("hashchange", handler);
      window.removeEventListener("beforeunload", leave);
    };
  }, []);
  const ctx = {
    session,
    credentialsReset:()=>{setSession(null);setIdentity(null);setProgress(null);setCsrf("new-account");},
    identity,
    login,
    logout,
    accountDeleted,
    catalog,
    progress,
    refresh,
    go,
    ask,
    active,
    recoveryAvailable,
    campusExit,
    studyExit,
  };
  const publicRoute = [
    "",
    "acesso",
    "acesso-antigo",
    "recuperar",
    "confira-email",
    "nova-senha",
    "senha-alterada",
    "rascunhos",
    "conta-excluida",
  ].includes(route[0] ?? "");
  let content;
  if (error)
    content = (
      <Empty icon="alert" title="Não foi possível conectar">
        <ErrorText error={error} />
        <Button onClick={() => location.reload()}>Tentar novamente</Button>
      </Empty>
    );
  else if (!introDone || session === undefined) content = <BootSplash onSkip={()=>setIntroDone(true)}/>;
  else if (route[0]==="rascunhos") content=<DesignSketches/>;
  else if (route[0]==="conta-excluida" && wasDeleted) content=<DeletedAccount/>;
  else if (route[0]==="editor") content=<DemoUnavailable/>;
  else if (["recuperar","nova-senha","confirmar-email"].includes(route[0])) content=<DemoUnavailable/>;
  else if (publicRoute)
    content = route[0] ? (
      <Auth key={route[0]} mode={route[0]} resetToken={route[1]} />
    ) : (
      <Landing />
    );
  else if (!session) content = <Auth mode="acesso" />;
  else if (session.role==="technologist" && route[0]==="planos") content=<Enrollment areaId={route[1]}/>;
  else if (session.role==="technologist" && route[0]==="conhecer") content=<Modes areaId={route[1]}/>;
  else if (session.role==="technologist" && route[0]==="laboratorios") content=<LabCatalog/>;
  else if (session.role==="technologist" && route[0]==="cursos") content=<CourseCatalog courseId={route[1]}/>;
  else if (session.role==="technologist" && route[0]==="areas") content=<Suspense fallback={<Loading/>}><TechAcademy areaId={route[1]} unitId={route[2]} activityOpen={route[3]==='atividade'}/></Suspense>;
  else if (["modos","seguranca","areas"].includes(route[0]) || (session.role==="technologist" && route[0]!=="conta" && !learningRoutes.includes(route[0]))) content=<Modes areaId={route[0]==="areas"?route[1]:undefined}/>;
  else
    content = (
      <Shell route={route}>
        <Page route={route} />
      </Shell>
    );
  return (
    <Context.Provider value={ctx}>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main");
          main?.setAttribute("tabindex", "-1");
          main?.focus();
        }}
      >
        Pular para o conteúdo
      </a>
      {content}
      {introDone && session !== undefined && !confirm && <Tutorial/>}
      {confirm && (
        <Dialog
          title={confirm.title}
          close={() => {
            confirm.resolve(false);
            setConfirm(null);
          }}
          footer={
            <>
              <Button
                kind="secondary"
                onClick={() => {
                  confirm.resolve(false);
                  setConfirm(null);
                }}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  confirm.resolve(true);
                  setConfirm(null);
                }}
              >
                {confirm.action}
              </Button>
            </>
          }
        >
          <p>{confirm.body}</p>
        </Dialog>
      )}
    </Context.Provider>
  );
}
function Shell({ children, route }) {
  const { session, go, logout } = useApp(),
    student = session.role === "student",
    technologist = session.role === "technologist",
    campus = route[0] === "campus",
    modeLabel = campus ? "Mapa Campus" : technologist && route[0] === "conta" ? "Áreas de segurança" : "Modo Disciplina",
    links = technologist ? [["modos", "shield", "Áreas de estudo"], ["inicio", "home", "Modo Disciplina"], ["modulos", "file", "Módulos"], ["campus", "lock", "Mapa Campus · indisponível"]] : campus ? [["campus", "lock", "Mapa Campus · indisponível"]] : student
      ? [
          ["inicio", "home", "Início"],
          ["modulos", "map", "Módulos"],
          ["minha-turma", "users", "Minha turma"],
        ]
      : [["turmas", "users", "Minhas turmas"]];
  const selected = [
    "niveis",
    "preparar",
    "rodada",
    "resultado",
    "historico",
    "conclusao",
    "revisao",
  ].includes(route[0])
    ? "modulos"
    : route[0];
  return (
    <div className="shell">
      <aside className="sidebar">
        <button
          className="brand-button"
          aria-label="Cyber Academy - início"
          onClick={() => go("modos")}
        >
          <Logo />
        </button>
        <button className="mode-switch-sidebar" onClick={()=>go("modos")} aria-label={modeLabel+" — trocar de experiência"}><Icon name={campus?"map":technologist&&route[0]==="conta"?"shield":"student"} size={20}/><span>{modeLabel}<small>Trocar de experiência</small></span><Icon name="shuffle" size={17}/></button>
        <p className="eyebrow side-label">
          ÁREA {student ? "DO ALUNO" : technologist ? "DE ESTUDOS" : "DO PROFESSOR"}
        </p>
        <nav aria-label="Menu principal">
          {links.map(([to, icon, label]) => (
            <button
              key={to}
              className={selected === to ? "selected" : ""}
              aria-current={selected === to ? "page" : undefined}
              onClick={() => go(to)}
            >
              <Icon name={icon} size={25} />
              {label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-note"><Icon name="shield" size={20}/><span>Conhecimento que protege.<small>Um nível de cada vez.</small></span></div><button className={"account-link "+(selected==="conta"?"selected":"")} aria-current={selected==="conta"?"page":undefined} onClick={()=>go("conta")}><Icon name="settings"/>Minha conta</button>
        <button className="logout" onClick={logout}>
          <Icon name="logout" />
          Sair
        </button></div>
      </aside>
      <div className="workspace">
        <header className="shellbar">
          <span className="breadcrumb">Cyber Academy <Icon name="chevron" size={14}/><strong>{route[0]==='conta'?'Minha conta':modeLabel}</strong></span><button className="profile" onClick={()=>go('conta')} aria-label="Abrir minha conta"><Avatar name={session.name}/><span>{session.name}<small>{profileFor(session.role).label} · Modo prática</small></span><Icon name="chevron" size={16}/></button>
        </header>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
function Page({ route: r }) {
  const { session } = useApp();
  if (r[0] === "conta") return <DemoAccount/>;
  if (r[0] === "campus") return <Campus/>;
  if (session.role === "teacher")
    return r[0] === "aluno" ? (
      <StudentDetail id={r[1]} />
    ) : r[0] === "turmas" && r[1] ? (
      <ClassRoster id={r[1]} />
    ) : (
      <Classes />
    );
  switch (r[0]) {
    case "modulos":
      return <Modules />;
    case "niveis":
      return <Levels moduleId={r[1]} />;
    case "preparar":
      return (
        <Preparation
          moduleId={r[1]}
          level={Number(r[2])}
          reviewed={r[3] === "revisado"}
        />
      );
    case "rodada":
      return <Round id={r[1]} />;
    case "resultado":
      return <Results id={r[1]} />;
    case "historico":
      return <History moduleId={r[1]} level={Number(r[2])} />;
    case "revisao":
      return <SeenReview moduleId={r[1]} level={Number(r[2])} />;
    case "conclusao":
      return <Completion moduleId={r[1]} type={r[2]} />;
    case "minha-turma":
      return <MyClass />;
    case "campus":
      return <Campus />;
    default:
      return <Dashboard />;
  }
}
function LegacyAuth(){
 const {login,go,session}=useApp();const [error,setError]=useState(null),[busy,setBusy]=useState(false),[mode,setMode]=useState('login'),[email,setEmail]=useState(''),[password,setPassword]=useState('');
 useEffect(()=>{if(location.hash.includes('acesso-antigo')){setBusy(true);api('/login',{legacy:true}).then(login).catch(setError).finally(()=>setBusy(false));}},[]);
 const enter=async e=>{e.preventDefault();setBusy(true);setError(null);try{const result=await api('/login',{email,password});setPassword('');login(result);}catch(e){setError(e);}finally{setBusy(false);}};
 return <><header className="public-header"><button className="brand-button" onClick={()=>go('')}><Logo/></button><Button kind="ghost" onClick={()=>go('')}>Voltar à apresentação</Button></header><main id="main" className="practice-access refined-access"><section className="access-story"><span className="hero-tag">APRENDA PARA SE PROTEGER</span><h1>Conhecimento hoje.<br/><em>Mais segurança<br/>a cada clique.</em></h1><p className="lead">Conheça as áreas, encontre seu caminho e aprenda com situações práticas.</p><div className="access-art" aria-hidden="true"><div className="access-ring"/><span className="access-shield"><Icon name="shield" size={80}/></span><span className="access-float float-mail"><Icon name="mail"/>Observe os sinais</span><span className="access-float float-lock"><Icon name="lock"/>Escolha com confiança</span></div><div className="access-points"><span><Icon name="check" size={17}/>Aprenda no seu ritmo</span><span><Icon name="check" size={17}/>Pratique com contexto</span></div></section><section className="access-options"><div className="access-switch" role="group" aria-label="Escolha de acesso"><button disabled={busy} aria-pressed={mode==='login'} onClick={()=>{setMode('login');setError(null);}}>Entrar</button><button disabled={busy} aria-pressed={mode==='register'} onClick={()=>{setMode('register');setError(null);}}>Criar conta</button></div>{mode==='register'?<Registration onBack={()=>setMode('login')}/>:<div className="login-content"><span className="account-kicker">SUA JORNADA CONTINUA</span><h2>Bom ter você aqui.</h2><p>Entre para retomar seus estudos ou conhecer uma nova área.</p>{session?<Button className="full" onClick={()=>login({user:session,csrf:session.generation})}>Continuar na minha conta</Button>:<form onSubmit={enter}><Field name="login-email" label="E-mail" type="email" autoComplete="username" maxLength={254} required value={email} onChange={e=>setEmail(e.target.value)} disabled={busy}/><Field name="login-password" label="Senha" type="password" autoComplete="current-password" maxLength={128} required value={password} onChange={e=>setPassword(e.target.value)} disabled={busy}/><Button type="submit" loading={busy} className="full">Entrar</Button></form>}<ErrorText error={error}/><Button kind="ghost" onClick={()=>go('recuperar')}>Esqueci minha senha</Button><p className="access-create">Primeira vez por aqui? <button onClick={()=>setMode('register')}>Crie sua conta</button></p><details className="legacy-access"><summary>Já usava a entrada pelo ChatGPT?</summary><p>Use o acesso anterior para manter seus estudos. Contas com e-mail e senha são independentes desse cadastro.</p><a className="button secondary" href={'/signin-with-chatgpt?return_to='+encodeURIComponent('/#/acesso-antigo')} target="_top">Acessar minha conta anterior</a></details></div>}<button className="editor-entry-link" onClick={()=>go('editor')}>Editor de conteúdos · acesso restrito</button></section></main></>;
}
function DeletedAccount(){
 const {go}=useApp();return <><header className="public-header"><Logo/></header><main id="main" className="deleted-page"><span className="deleted-check"><Icon name="check" size={35}/></span><p className="eyebrow">EXCLUSÃO CONCLUÍDA</p><h1>Seus dados foram excluídos.</h1><p>Os dados desta demonstração foram removidos deste navegador. Nenhuma conta online foi alterada.</p><p className="muted">Você pode começar uma nova jornada quando quiser.</p><div className="actions"><Button onClick={()=>go('acesso')} icon="right">Começar novamente</Button><Button kind="secondary" onClick={()=>go('')}>Voltar à apresentação</Button></div></main></>;
}

function Auth(){return <DemoAccess/>;}
