import SpotlightCard from "./components/SpotlightCard.jsx";
import {ShimmerButton} from "./components/ShimmerButton.jsx";
import React, { useState, useEffect } from "react";
import {
  useApp,
  api,
  Icon,
  Button,
  Badge,
  Back,
  Progress,
  Title,
  Loading,
  Empty,
  ErrorText,
  useLoad,
  LoadBoundary,
  date,
  Avatar,
} from "./core.jsx";
const prep = (m, l, reviewed = false) =>
  "preparar/" + m + "/" + l + (reviewed ? "/revisado" : "");
function Missing() {
  return (
    <Empty icon="lock" title="Este nível ainda não está disponível">
      Conclua os níveis anteriores para continuar.
    </Empty>
  );
}
export function Dashboard() {
  const { session, progress: p, go, refresh } = useApp();
  const [error, setError] = useState(null);
  if (!p) return <Loading />;
  const m = p.modules.find((m) => !m.completed),
    l = m?.levels.find((l) => !l.passed && !l.optional);
  const reset = async () => {
    try {
      await api("/rounds/" + p.activeRound.id + "/abandon", {});
      await refresh();
    } catch (e) {
      setError(e);
    }
  };
  return (
    <>
      <Title
        title={
          p.totalMain
            ? "Seu painel"
            : "Boas-vindas, " + session.name.split(" ")[0] + "!"
        }
        description={
          p.totalMain
            ? "Retome seus estudos ou explore o Campus."
            : "Comece sua aprendizagem ou explore o Campus."
        }
      />
      <section className="progress-summary">
        <div className="summary-main">
          <h3>Seu progresso</h3>
          <div className="summary-line">
            <div>
              <strong>{p.totalMain} de 36</strong>
              <p>níveis principais concluídos</p>
            </div>
            <Progress value={(p.totalMain / 36) * 100} />
          </div>
        </div>
        <div>
          <strong>{p.totalModules} de 6</strong>
          <p>módulos concluídos</p>
        </div>
        <p>
          Os níveis Coringa
          <br />
          são opcionais.
        </p>
      </section>
      {p.activeRound && (
        <div className="notice">
          <Icon name="refresh" />
          <div>
            Há uma rodada anterior não concluída. Ao reiniciar, ela começa do
            zero.
            <ErrorText error={error} />
          </div>
          <Button kind="secondary" onClick={reset}>
            Reiniciar rodada
          </Button>
        </div>
      )}
      <div className="dashboard-grid">
        <section>
          <SpotlightCard className="next-level" theme="light" spotlightColor="#54b7f4" intensity={.4} flare={false}>
            <p className="eyebrow">
              {p.totalMain ? "SEU PRÓXIMO NÍVEL" : "SEU PRIMEIRO NÍVEL"}
            </p>
            <h2>{m?.title ?? "Trilha principal concluída"}</h2>
            {l ? (
              <>
                <div className="inline">
                  <h3>Nível {l.number}</h3>
                  <Badge>{l.difficulty}</Badge>
                </div>
                <p>10 situações · Meta: 8 acertos</p>
                <ShimmerButton icon="right" onClick={() => go(prep(m.id, l.number))}>
                  {p.totalMain
                    ? "Continuar para o nível " + l.number
                    : "Preparar primeiro nível"}
                </ShimmerButton>
              </>
            ) : (
              <Button onClick={() => go("conclusao/trilha/principal")}>
                Ver minha conclusão
              </Button>
            )}
            <Icon className="next-icon" name={m?.icon ?? "check"} size={100} />
          </SpotlightCard>
          <h2 className="section-heading">Seus módulos</h2>
          <div className="compact-modules">
            {p.modules.map((m) => (
              <button
                key={m.id}
                onClick={() => m.available && go("niveis/" + m.id)}
                disabled={!m.available}
              >
                <span className="icon-disc">
                  <Icon name={m.icon} />
                </span>
                <strong>{m.title}</strong>
                <span>{m.mainCompleted} de 6</span>
                <Icon
                  name={
                    m.completed ? "check" : m.available ? "chevron" : "lock"
                  }
                  size={19}
                />
                <span>
                  {m.completed
                    ? "Concluído"
                    : m.available
                      ? m.mainCompleted
                        ? "Em andamento"
                        : "Disponível"
                      : "Bloqueado"}
                </span>
              </button>
            ))}
          </div>
          <p className="muted small-copy">
            Conclua os 6 níveis principais para liberar o próximo módulo.
          </p>
        </section>
        <SpotlightCard className="dashboard-campus" theme="light" spotlightColor="#54b7f4" intensity={.3} flare={false}>
          <h2>Mapa Campus</h2>
          <p className="lead">
            Explore ambientes, converse com personagens e resolva missões.
          </p>
          <img src="/assets/campus.png" alt="Prévia do Mapa Campus" />
          <h3>Prévia do Campus</h3>
          <p>Uma experiência independente dos módulos.</p>
          <Button className="full" onClick={() => go("campus")} icon="right">
            Conhecer o Campus
          </Button>
          <p className="small-copy muted">
            O progresso desta versão fica salvo neste navegador.
          </p>
        </SpotlightCard>
      </div>
      {session.role === "student" && !p.class && (
        <div className="notice">
          <Icon name="alert" />
          <span>Você pode estudar sem turma e entrar em uma depois.</span>
          <button className="text-button" onClick={() => go("minha-turma")}>
            Minha turma <Icon name="right" size={17} />
          </button>
        </div>
      )}
    </>
  );
}
export function Modules() {
  const { progress: p, go } = useApp();
  if (!p) return <Loading />;
  return (
    <>
      <Title
        title="Seus módulos"
        description="Avance na sequência e acompanhe o que já concluiu."
      />
      <div className="progress-summary">
        <div>
          <strong>{p.totalMain} de 36</strong>
          <p>níveis principais concluídos</p>
          <Progress value={(p.totalMain / 36) * 100} />
        </div>
        <div>
          <strong>{p.totalModules} de 6</strong>
          <p>módulos concluídos</p>
        </div>
      </div>
      <div className="notice">
        <Icon name="alert" />
        <span>Cada módulo tem 6 níveis principais e 2 Coringas opcionais.</span>
        <span>10 situações por tentativa · Meta: 80%</span>
      </div>
      <div className="module-list">
        {p.modules.map((m, i) => (
          <div
            className={
              "module-row " + (m.available && !m.completed ? "current" : "")
            }
            key={m.id}
          >
            <span className="number">{i + 1}</span>
            <div className="grow">
              <h2>{m.title}</h2>
              <p>{m.description}</p>
            </div>
            <div className="module-state">
              {m.available ? (
                <>
                  <span className={m.completed ? "green" : "blue"}>
                    {m.completed
                      ? "Concluído"
                      : m.mainCompleted
                        ? "Em andamento"
                        : "Disponível"}
                  </span>
                  <p>{m.mainCompleted} de 6 níveis principais</p>
                </>
              ) : (
                <>
                  <span>
                    <Icon name="lock" size={18} />
                    Bloqueado
                  </span>
                  <p>Conclua {p.modules[i - 1]?.title} para liberar.</p>
                </>
              )}
            </div>
            {m.available && (
              <Button onClick={() => go("niveis/" + m.id)} icon="right">
                Ver níveis
              </Button>
            )}
          </div>
        ))}
      </div>
      <p className="muted">
        Concluir os 6 níveis principais libera o próximo módulo. Coringas são
        opcionais.
      </p>
    </>
  );
}
export function Levels({ moduleId }) {
  const { progress: p, go } = useApp();
  if (!p) return <Loading />;
  const m = p.modules.find((m) => m.id === moduleId);
  if (!m?.available) return <Missing />;
  return (
    <>
      <Back to="modulos">Módulos</Back>
      <Title
        title={m.title}
        description="Avance pelos níveis e aprenda a analisar situações com segurança."
      />
      <div className="level-progress">
        <div>
          <h3>{m.mainCompleted} de 6 níveis principais concluídos</h3>
          <Progress value={(m.mainCompleted / 6) * 100} />
          <p>{Math.round((m.mainCompleted / 6) * 100)}% de progresso</p>
        </div>
        <span>10 situações por tentativa · Meta: 80%</span>
      </div>
      <h2 className="section-heading">Sua sequência de aprendizagem</h2>
      {m.levels.map((l) => (
        <React.Fragment key={l.number}>
          {l.number === 7 && (
            <div className="optional-title">
              <h2>Desafios opcionais</h2>
              <p>Coringa mistura situações fáceis, médias e difíceis.</p>
            </div>
          )}
          <div
            className={
              "level-row " + (l.unlocked && !l.passed ? "current" : "")
            }
          >
            <span className="number">{l.number}</span>
            <div className="grow">
              <div className="inline">
                <h2>Nível {l.number}</h2>
                <Badge>{l.difficulty}</Badge>
                {l.optional && <span className="muted">Opcional</span>}
              </div>
              <p>{l.objective}</p>
            </div>
            {l.passed ? (
              <>
                <div className="level-state">
                  <Icon name="check" />
                  <div>
                    Concluído<p>Melhor: {l.best}%</p>
                  </div>
                </div>
                <Button
                  kind="secondary"
                  onClick={() => go("historico/" + m.id + "/" + l.number)}
                >
                  Ver resultados
                </Button>
              </>
            ) : l.unlocked ? (
              <Button icon="right" onClick={() => go(prep(m.id, l.number))}>
                Preparar nível
              </Button>
            ) : (
              <span className="locked">
                <Icon name="lock" />
                Bloqueado
              </span>
            )}
          </div>
        </React.Fragment>
      ))}
      {m.index < 5 && (
        <div className="notice">
          <Icon name={m.completed ? "check" : "lock"} size={30} />
          <div>
            <h3>Próximo módulo: {p.modules[m.index + 1].title}</h3>
            <p>
              {m.completed
                ? "Disponível para continuar sua aprendizagem."
                : "Conclua os 6 níveis principais para liberar o próximo módulo."}
            </p>
          </div>
          {m.completed && (
            <Button onClick={() => go("niveis/" + p.modules[m.index + 1].id)}>
              Continuar
            </Button>
          )}
        </div>
      )}
    </>
  );
}
export function Preparation({ moduleId, level, reviewed = false }) {
  const { progress: p, go, ask, refresh, active } = useApp();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(null);
  if (!p) return <Loading />;
  const m = p.modules.find((m) => m.id === moduleId),
    l = m?.levels.find((l) => l.number === level);
  if (!l?.unlocked) return <Missing />;
  const count = l.remaining ? Math.min(10, l.remaining) : 10,
    repeated = !l.remaining;
  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      if (p.activeRound) {
        if (
          !(await ask(
            "Recomeçar a rodada?",
            "A rodada anterior será descartada. Seus níveis concluídos continuam salvos.",
            "Recomeçar",
          ))
        )
          return;
        await api("/rounds/" + p.activeRound.id + "/abandon", {});
        active.current = null;
      }
      const r = await api("/rounds", {
        module: moduleId,
        level,
        reviewConfirmed: reviewed,
      });
      active.current = r.id;
      await go("rodada/" + r.id);
      await refresh();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Back to={"niveis/" + m.id}>Voltar aos níveis</Back>
      <p className="eyebrow module-label">{m.title}</p>
      <Title
        title={
          <span className="level-title">
            <span>
              {count < 10
                ? "Uma rodada com situações inéditas"
                : "Prepare-se para o nível " + level}
            </span>
            <Badge>{l.difficulty}</Badge>
          </span>
        }
        description="Leia as orientações antes de começar."
      />
      <div className="preparation-grid">
        <section>
          <h2>Seu objetivo</h2>
          <h3 className="objective">{l.objective}</h3>
          <p className="lead">
            {moduleId === "phishing" && Number(level) === 3
              ? "Analise os links apresentados nos e-mails e compare o endereço de destino com o serviço mencionado."
              : "Observe o contexto e as informações apresentadas antes de escolher uma resposta."}
          </p>
          <hr />
          <h2>Como funciona</h2>
          <ol className="instruction-list">
            <li>
              <span className="number">1</span>Observe a simulação e o contexto.
            </li>
            <li>
              <span className="number">2</span>Escolha uma resposta por
              situação.
            </li>
            <li>
              <span className="number">3</span>Veja a explicação após responder
              e avance.
            </li>
          </ol>
          <p>Ao terminar, você poderá revisar todas as respostas.</p>
          {count < 10 && (
            <div className="notice">
              Restam {count} situações inéditas. Você pode responder a todas em
              uma rodada menor.
            </div>
          )}
          {repeated && (
            <div className="notice">
              Você já viu todas as situações deste nível. A nova tentativa usará
              10 situações já vistas, embaralhadas.
            </div>
          )}
        </section>
        <aside className="round-summary">
          <h2>Sua rodada</h2>
          {[
            ["chart", "Dificuldade", l.difficulty, "Definida pelo nível"],
            [
              "file",
              "Quantidade",
              count + " situações",
              repeated
                ? "Já vistas, embaralhadas"
                : l.remaining + " inéditas disponíveis",
            ],
            [
              "target",
              "Meta para avançar",
              Math.ceil(count * 0.8) + " acertos de " + count,
              "Pelo menos 80%",
            ],
          ].map(([icon, label, value, desc]) => (
            <div className="summary-item" key={label}>
              <span className="icon-disc">
                <Icon name={icon} size={30} />
              </span>
              <div>
                <p>{label}</p>
                <strong>{value}</strong>
                <p>{desc}</p>
              </div>
            </div>
          ))}
          <ErrorText error={error} />
          {repeated && !reviewed ? (
            <Button
              className="full"
              onClick={() => go("revisao/" + m.id + "/" + level)}
            >
              Revisar antes de repetir
            </Button>
          ) : (
            <Button
              className="full"
              onClick={start}
              loading={busy}
              icon="right"
            >
              {count < 10
                ? "Iniciar rodada menor"
                : repeated
                  ? "Iniciar nova tentativa"
                  : "Iniciar nível"}
            </Button>
          )}
          <p className="small-copy center">
            {level < 6
              ? "Conclua este nível para liberar o nível " + (level + 1) + "."
              : l.optional
                ? "Este desafio é opcional."
                : "Conclua os níveis principais para avançar."}
          </p>
        </aside>
      </div>
      <div className="notice">
        <Icon name="alert" />
        Se sair durante a rodada, precisará recomeçá-la. Os níveis concluídos
        continuam salvos.
      </div>
    </>
  );
}
export function Simulation({ q, moduleId, feedback = false }) {
  const [showDestination, setShowDestination] = useState(false),
    [playing, setPlaying] = useState(false);
  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
    },
    [q.id],
  );
  const speak = () => {
    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(
      q.lines.map((l) => l.speaker + ": " + l.text).join(". "),
    );
    utterance.lang = "pt-BR";
    utterance.rate = 0.95;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    window.speechSynthesis.speak(utterance);
    setPlaying(true);
  };
  const dest = q.destination || "Nenhum link apresentado nesta situação.";
  return (
    <div className="simulation">
      {q.context && moduleId !== "qrcode" && (
        <p className="context-note">{q.context}</p>
      )}
      {moduleId === "phishing" ? (
        <div className="email-sim">
          <div className="email-subject">
            <Icon name="mail" />
            Assunto: {q.subject}
          </div>
          <div className="email-from">
            <Avatar name={q.name} />
            <div>
              <strong>{q.name}</strong>
              <p className={feedback ? "highlight" : ""}>{q.from}</p>
              <p>Para: você</p>
            </div>
            <span className="muted">Hoje</span>
          </div>
          <p className="message-body">{q.body}</p>
          {q.destination && (
            <div className="destination">
              <span>Destino do link</span>
              <code className={feedback ? "highlight" : ""}>{dest}</code>
            </div>
          )}
          <p className="sim-caption">
            Conteúdo fictício para aprendizagem. Links não abrem sites externos.
          </p>
        </div>
      ) : moduleId === "smishing" ? (
        <div className="sms-sim">
          <header>
            <Icon name="message" />
            <div>
              <strong>{q.from || q.name}</strong>
              <p>Mensagem de texto · SMS</p>
            </div>
          </header>
          <div className="sms-bubble">{q.body}</div>
          {q.destination && (
            <div className="destination">
              <span>Destino do link</span>
              <code>{dest}</code>
            </div>
          )}
          <p className="sim-caption">Conteúdo fictício para aprendizagem.</p>
        </div>
      ) : moduleId === "https" ? (
        <div className="browser-sim">
          <div className="browser-tab">
            <Icon name="file" />
            {q.name}
          </div>
          <div className="address-bar">
            <Icon
              name={q.destination.startsWith("https:") ? "lock" : "alert"}
              size={18}
            />
            <code>{q.destination}</code>
          </div>
          <div className="web-content">
            <span className="icon-disc">
              <Icon name="shield" size={35} />
            </span>
            <h2>{q.subject}</h2>
            <p>{q.pageHint || q.body}</p>
            <p className="sim-caption">
              Página simulada. Não é um site externo.
            </p>
          </div>
        </div>
      ) : moduleId === "qrcode" ? (
        <div className="qr-sim">
          <h3>{q.name}</h3>
          <p>{q.context || q.body}</p>
          <div className="qr-illustration">
            <Icon name="qr" size={150} />
            <p>Representação de um QR Code</p>
          </div>
          <h3>{q.purpose || q.subject}</h3>
          <Button
            kind="secondary"
            onClick={() => setShowDestination(true)}
            icon="search"
          >
            Analisar destino
          </Button>
          {(showDestination || feedback) && (
            <div className="destination">
              <span>Endereço apresentado ao ler o QR Code</span>
              <code>{dest}</code>
            </div>
          )}
          <p className="sim-caption">
            Simulação educativa. Nenhuma página externa será aberta.
          </p>
        </div>
      ) : moduleId === "social" ? (
        <div className="social-sim">
          <header>
            <Avatar name={q.name} />
            <div>
              <strong>{q.name}</strong>
              <p>{q.from ? "@" + q.from : q.platform}</p>
            </div>
          </header>
          <p className="message-body">{q.body}</p>
          {q.destination && (
            <div className="destination">
              <code>{dest}</code>
            </div>
          )}
          <footer>
            <Icon name="message" />
            Publicação simulada · {q.platform || "Rede social"}
          </footer>
        </div>
      ) : (
        <div className="call-sim">
          <header>
            <span className="icon-disc">
              <Icon name="phone" size={32} />
            </span>
            <div>
              <h3>{q.name}</h3>
              <p>{q.from}</p>
            </div>
          </header>
          <h3>{q.subject}</h3>
          {"speechSynthesis" in window && (
            <Button
              onClick={speak}
              icon={playing ? "stop" : "play"}
              kind="secondary"
            >
              {playing ? "Parar leitura" : "Ouvir transcrição"}
            </Button>
          )}
          <p className="small-copy muted">Leitura por voz do navegador.</p>
          <div className="transcript">
            {q.lines.map((l, i) => (
              <p key={i}>
                <strong>{l.speaker}</strong>
                {l.text}
              </p>
            ))}
          </div>
          <p className="sim-caption">Ligação fictícia para aprendizagem.</p>
        </div>
      )}
    </div>
  );
}
export function Round({ id }) {
  const { catalog, go, active, refresh } = useApp();
  const [r, setR] = useState(null),
    [error, setError] = useState(null),
    [busy, setBusy] = useState(false),
    [feedback, setFeedback] = useState(null),
    [choice, setChoice] = useState(null);
  useEffect(() => {
    let alive = true;
    api("/rounds/" + id)
      .then(async (r) => {
        if (!alive) return;
        if (r.status === "completed") {
          active.current = null;
          go("resultado/" + id);
          return;
        }
        if (r.status === "abandoned") {
          go(prep(r.module, r.level));
          return;
        }
        if (active.current !== id) {
          await api("/rounds/" + id + "/abandon", {});
          await refresh();
          go(prep(r.module, r.level));
          return;
        }
        setR(r);
      })
      .catch(setError);
    return () => {
      alive = false;
    };
  }, [id]);
  const answer = async (value) => {
    setChoice(value);
    setBusy(true);
    setError(null);
    try {
      const result = await api("/rounds/" + id + "/answer", {
        question: r.current.id,
        choice: value,
      });
      setFeedback(result.feedback);
      setR(result.state);
      if (result.state.status === "completed") {
        active.current = null;
        await refresh();
      }
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  const next = async () => {
    if (r.status === "completed") {
      go("resultado/" + id);
      return;
    }
    setBusy(true);
    try {
      setR(await api("/rounds/" + id));
      setFeedback(null);
      setChoice(null);
      setError(null);
      window.scrollTo(0, 0);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  if (!r)
    return error ? (
      <Empty title="Não foi possível abrir a rodada">
        <ErrorText error={error} />
        <Button onClick={() => go("inicio")}>Voltar ao painel</Button>
      </Empty>
    ) : (
      <Loading />
    );
  const m = catalog.find((m) => m.id === r.module),
    l = m?.levels.find((l) => l.number === r.level),
    q = feedback?.question ?? r.current;
  if (!q) return <Loading />;
  return (
    <>
      <Title
        title={m?.title}
        description="Analise a situação antes de responder."
        actions={
          <Button
            kind="secondary"
            icon="logout"
            onClick={() => go("niveis/" + r.module)}
          >
            Sair da rodada
          </Button>
        }
      />
      <div className="round-status">
        <div>
          <strong>Nível {r.level}</strong>
          <Badge>{l?.difficulty}</Badge>
          <strong>
            Situação {feedback ? r.index : r.index + 1} de {r.total}
          </strong>
        </div>
        <div className="round-progress">
          <p>
            {r.index} de {r.total} respondidas
          </p>
          <div>
            <Progress value={(r.index / r.total) * 100} />
            <span>{Math.round((r.index / r.total) * 100)}%</span>
          </div>
        </div>
      </div>
      <div className="simulation-grid">
        <section>
          <Simulation
            key={q.id}
            q={q}
            moduleId={r.module}
            feedback={!!feedback}
          />
          <h2 className="question">{q.prompt}</h2>
          <div
            className={"answers " + (q.choices.length > 2 ? "vertical" : "")}
          >
            {q.choices.map((c) => (
              <button
                disabled={busy || !!feedback}
                key={c.id}
                className={
                  (choice === c.id ? "chosen " : "") +
                  (feedback && c.id === feedback.correctChoice
                    ? "correct "
                    : feedback && choice === c.id && !feedback.correct
                      ? "incorrect"
                      : "")
                }
                onClick={() => answer(c.id)}
              >
                <span className="answer-mark">
                  {feedback && c.id === feedback.correctChoice ? (
                    <Icon name="check" size={19} />
                  ) : feedback && choice === c.id ? (
                    <Icon name="x" size={19} />
                  ) : null}
                </span>
                {c.text}
              </button>
            ))}
          </div>
          <ErrorText error={error} />
          {error && choice && !feedback && (
            <Button onClick={() => answer(choice)} loading={busy}>
              Tentar enviar novamente
            </Button>
          )}
          {feedback && <p className="small-copy green">Resposta registrada.</p>}
        </section>
        <aside
          className={
            "feedback-panel " +
            (feedback ? (feedback.correct ? "success" : "failure") : "")
          }
          aria-live="polite"
        >
          {feedback ? (
            <>
              <div className="feedback-heading">
                <span className="icon-disc">
                  <Icon name={feedback.correct ? "check" : "x"} size={35} />
                </span>
                <h2>
                  {feedback.correct ? "Você acertou!" : "Vamos entender melhor"}
                </h2>
              </div>
              <h3>
                {feedback.correct
                  ? "Boa análise da situação."
                  : "Esta não era a resposta mais segura."}
              </h3>
              <p className="explanation">{feedback.explanation}</p>
              <hr />
              <h3>Resposta esperada</h3>
              <p>
                {q.choices.find((c) => c.id === feedback.correctChoice)?.text}
              </p>
              <Button
                loading={busy}
                className="full next-question"
                icon="right"
                onClick={next}
              >
                {r.status === "completed"
                  ? "Ver resultado"
                  : "Próxima situação"}
              </Button>
              <p className="small-copy center">
                Ao final, você poderá revisar todas as respostas.
              </p>
            </>
          ) : (
            <>
              <div className="feedback-heading">
                <span className="icon-disc">
                  <Icon name="message" size={31} />
                </span>
                <h2>Sua análise</h2>
              </div>
              <p className="lead">Leia a situação e escolha uma resposta.</p>
              <p>A explicação aparecerá aqui depois da sua resposta.</p>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
export function Review({ result }) {
  return (
    <section className="review">
      <h2>Revisão das respostas</h2>
      <p>
        Abra uma situação para rever{" "}
        {result.review.some((r) => r.answer) ? "sua resposta e " : ""}a
        explicação.
      </p>
      {result.review.map(({ question: q, answer: a }, i) => (
        <details key={q.id}>
          <summary>
            <span className="number small">{i + 1}</span>
            <strong>Situação {String(i + 1).padStart(2, "0")}</strong>
            {a ? (
              <span className={a.correct ? "green" : "red"}>
                <Icon name={a.correct ? "check" : "x"} size={18} />
                {a.correct ? "Acertou" : "Errou"}
              </span>
            ) : (
              <span className="muted">Revisar</span>
            )}
            <Icon name="chevron" size={17} />
          </summary>
          <div className="review-body">
            <Simulation q={q} moduleId={result.module} feedback />
            <div>
              <h3>{q.prompt}</h3>
              {a && (
                <p>
                  <strong>Sua resposta:</strong>{" "}
                  {q.choices.find((c) => c.id === a.choice)?.text}
                </p>
              )}
              <p>
                <strong>Resposta esperada:</strong>{" "}
                {q.choices.find((c) => c.id === q.correct)?.text}
              </p>
              <div className="notice">{q.explanation}</div>
            </div>
          </div>
        </details>
      ))}
    </section>
  );
}
export function SeenReview({ moduleId, level }) {
  const { go } = useApp(),
    state = useLoad("/review/" + moduleId + "/" + level);
  return (
    <>
      <Back to={prep(moduleId, level)}>Voltar à preparação</Back>
      <Title
        title="Revise antes de tentar novamente"
        description="O banco inédito deste nível foi esgotado. Revise as situações vistas, inclusive nas rodadas não concluídas."
      />
      <LoadBoundary {...state}>
        {state.data && (
          <>
            <Review result={state.data} />
            <Button
              icon="right"
              onClick={() => go(prep(moduleId, level, true))}
            >
              Concluir revisão e preparar nova tentativa
            </Button>
          </>
        )}
      </LoadBoundary>
    </>
  );
}
export function Results({ id }) {
  const { catalog, progress: p, refresh, go } = useApp(),
    state = useLoad("/rounds/" + id + "/result");
  useEffect(() => {
    refresh().catch(state.setError);
  }, [id]);
  const r = state.data;
  if (!r) return <LoadBoundary {...state} />;
  const m =
      p?.modules.find((m) => m.id === r.module) ??
      catalog.find((m) => m.id === r.module),
    l = m?.levels.find((l) => l.number === r.level);
  const next = () =>
    r.level === 6
      ? go(
          m?.index === 5
            ? "conclusao/trilha/principal"
            : "conclusao/" + r.module + "/principal",
        )
      : r.level === 8
        ? go("conclusao/" + r.module + "/coringa")
        : go(prep(r.module, r.level + 1));
  const retry = () =>
    go(
      l?.remaining
        ? prep(r.module, r.level)
        : "revisao/" + r.module + "/" + r.level,
    );
  return (
    <>
      <Back to={"niveis/" + r.module}>Voltar aos níveis</Back>
      <Title
        title="Resultado do nível"
        description={m?.title + " · Nível " + r.level}
        actions={<Badge>{l?.difficulty}</Badge>}
      />
      <div className="result-grid">
        <section className="result-summary">
          <div className="inline">
            <span className={"icon-disc " + (r.passed ? "success" : "")}>
              <Icon name={r.passed ? "check" : "refresh"} size={32} />
            </span>
            <div>
              <h2>
                {r.passed ? "Nível concluído!" : "Vamos tentar novamente"}
              </h2>
              <p>
                {r.passed
                  ? "Você atingiu a meta de 80%."
                  : "Você ainda não atingiu a meta de 80%."}
              </p>
            </div>
          </div>
          <div className="score-line">
            <div>
              <strong>
                {r.correct} de {r.total}
              </strong>
              <p>situações corretas</p>
            </div>
            <div>
              <strong>{r.percentage}%</strong>
              <p>de aproveitamento</p>
            </div>
            <div>
              <strong>
                {r.correct} acertos · {r.total - r.correct} erros
              </strong>
              <p>nesta rodada</p>
            </div>
          </div>
          <p className="small-copy">
            Meta para avançar: pelo menos {Math.ceil(r.total * 0.8)} acertos (
            {r.total} situações).
          </p>
        </section>
        <aside className="next-step">
          <h3>Seu próximo passo</h3>
          {r.passed ? (
            <>
              <p>Continue sua aprendizagem ou revise suas respostas abaixo.</p>
              <Button className="full" icon="right" onClick={next}>
                {r.level === 6
                  ? "Concluir módulo"
                  : r.level === 8
                    ? "Concluir Coringas"
                    : "Preparar nível " + (r.level + 1)}
              </Button>
            </>
          ) : (
            <>
              <h2>
                {l?.remaining ? "Nova tentativa" : "Revise e tente novamente"}
              </h2>
              <p>
                {l?.remaining
                  ? l.remaining + " situações inéditas disponíveis neste nível."
                  : "Você já viu todas as situações deste nível. Após revisar, tente novamente com situações embaralhadas."}
              </p>
              <Button className="full" icon="right" onClick={retry}>
                {l?.remaining
                  ? "Tentar novamente"
                  : "Revisar e tentar novamente"}
              </Button>
              <p className="small-copy">
                A aprovação anterior, se existir, continua salva.
              </p>
            </>
          )}
        </aside>
      </div>
      <ErrorText error={state.error} />
      <Review result={r} />
      {r.passed && (
        <div className="actions">
          <Button
            kind="secondary"
            onClick={() => go("historico/" + r.module + "/" + r.level)}
          >
            Ver todas as tentativas
          </Button>
          <Button kind="ghost" onClick={retry}>
            Repetir a rodada inteira
          </Button>
        </div>
      )}
    </>
  );
}
export function History({ moduleId, level }) {
  const { progress: p, go } = useApp();
  if (!p) return <Loading />;
  const m = p.modules.find((m) => m.id === moduleId),
    l = m?.levels.find((l) => l.number === level),
    rounds = p.rounds.filter((r) => r.module === moduleId && r.level === level);
  if (!l) return <Missing />;
  return (
    <>
      <Back to={"niveis/" + moduleId}>Voltar aos níveis</Back>
      <Title
        title={"Resultados do nível " + level}
        description={m.title + " · " + l.difficulty}
      />
      {rounds.length ? (
        <>
          <div className="progress-summary">
            <div>
              <p>Melhor resultado</p>
              <strong>{l.best}%</strong>
            </div>
            <div>
              <p>Meta</p>
              <strong>80%</strong>
            </div>
            <Badge kind={l.passed ? "easy" : "medium"}>
              {l.passed ? "Nível concluído" : "Em andamento"}
            </Badge>
          </div>
          <h2>Suas tentativas</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tentativa</th>
                  <th>Data</th>
                  <th>Resultado</th>
                  <th>Situação</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {rounds.map((r, i) => (
                  <tr key={r.id}>
                    <td>Tentativa {rounds.length - i}</td>
                    <td>{date(r.finished)}</td>
                    <td>
                      {r.correct}/{r.total} · {r.percentage}%
                    </td>
                    <td>
                      <Badge kind={r.passed ? "easy" : "medium"}>
                        {r.passed ? "Meta atingida" : "Abaixo da meta"}
                      </Badge>
                    </td>
                    <td>
                      <Button
                        kind="secondary"
                        onClick={() => go("resultado/" + r.id)}
                      >
                        Revisar respostas
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="notice">
            <Icon name="alert" />
            Revisar uma tentativa não altera seu progresso.
          </div>
        </>
      ) : (
        <Empty title="Nenhuma tentativa concluída">
          Complete uma rodada para consultar suas respostas.
        </Empty>
      )}
    </>
  );
}
export function Completion({ moduleId, type }) {
  const { progress: p, go } = useApp();
  if (!p) return <Loading />;
  const trail = moduleId === "trilha",
    m = p.modules.find((m) => m.id === moduleId),
    optional = type === "coringa";
  if (
    (trail && p.totalModules < 6) ||
    (!trail && (!m?.completed || (optional && m.optionalCompleted < 2)))
  )
    return <Missing />;
  return (
    <>
      <Title
        title={
          trail
            ? "Você concluiu a trilha principal!"
            : optional
              ? "Desafios Coringa concluídos!"
              : "Módulo concluído!"
        }
        description={
          trail
            ? "Os 6 módulos e os 36 níveis principais foram concluídos."
            : optional
              ? "Você concluiu os dois níveis opcionais de " + m.title + "."
              : "Você concluiu os 6 níveis principais de " + m.title + "."
        }
      />
      <div className="completion-banner">
        <span className="icon-disc success">
          <Icon name="check" size={42} />
        </span>
        <div>
          <strong>
            {trail ? "6 de 6 módulos" : "6 de 6 níveis principais"}
          </strong>
          <p>{trail ? "36 de 36 níveis principais" : "100% neste módulo"}</p>
        </div>
        <div>
          <strong>
            {optional
              ? "2 de 2 níveis Coringa"
              : p.totalModules + " de 6 módulos concluídos"}
          </strong>
          <p>
            {optional ? "100% nos desafios opcionais" : "na trilha principal"}
          </p>
        </div>
      </div>
      {trail ? (
        <>
          <h2>Seu percurso</h2>
          <div className="completion-list">
            {p.modules.map((m, i) => (
              <button key={m.id} onClick={() => go("niveis/" + m.id)}>
                <span className="number small">{i + 1}</span>
                <strong>{m.title}</strong>
                <Badge kind="easy">Concluído</Badge>
                <span>6/6 níveis principais</span>
                <Icon name="chevron" />
              </button>
            ))}
          </div>
          <h2>Continue praticando</h2>
          <p>
            Revise seus resultados ou explore os níveis Coringa opcionais de
            cada módulo.
          </p>
        </>
      ) : (
        <>
          <h2>Seu próximo passo</h2>
          {m.index < 5 && (
            <div className="notice">
              <Icon name={p.modules[m.index + 1].icon} size={32} />
              <div>
                <h3>{p.modules[m.index + 1].title}</h3>
                <p>Liberado após os 6 níveis principais.</p>
              </div>
              <Button
                onClick={() => go(prep(p.modules[m.index + 1].id, 1))}
                icon="right"
              >
                Continuar
              </Button>
            </div>
          )}
          <h2>
            {optional ? "Seus desafios opcionais" : "Quer um desafio extra?"}
          </h2>
          <p>
            Os níveis Coringa são opcionais e não bloqueiam o próximo módulo.
          </p>
          <div className="completion-list">
            {m.levels.slice(6).map((l) => (
              <button
                key={l.number}
                disabled={!l.unlocked}
                onClick={() =>
                  go(
                    l.passed
                      ? "historico/" + m.id + "/" + l.number
                      : prep(m.id, l.number),
                  )
                }
              >
                <span className="number">{l.number}</span>
                <strong>Nível {l.number}</strong>
                <Badge>Coringa</Badge>
                <span>
                  {l.passed
                    ? "Ver resultados"
                    : l.unlocked
                      ? "Preparar desafio"
                      : "Conclua o nível 7 para liberar"}
                </span>
                <Icon name={l.unlocked ? "chevron" : "lock"} />
              </button>
            ))}
          </div>
        </>
      )}
      <div className="actions">
        <Button kind="secondary" onClick={() => go("modulos")}>
          Voltar aos módulos
        </Button>
        <Button kind="ghost" onClick={() => go("campus")}>
          Abrir Mapa Campus
        </Button>
      </div>
    </>
  );
}
