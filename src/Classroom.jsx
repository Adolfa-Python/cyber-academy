import React, { useState, useRef } from "react";
import {
  useApp,
  api,
  Icon,
  Button,
  Badge,
  Avatar,
  Title,
  Empty,
  Back,
  Field,
  ErrorText,
  Dialog,
  useLoad,
  LoadBoundary,
  date,
  requestId as makeId,
} from "./core.jsx";
import { Review } from "./Learning.jsx";
function CopyCode({ code }) {
  const [copied, setCopied] = useState(false),
    [error, setError] = useState(false);
  const copy = async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(code);
      else {
        const input = document.createElement("textarea");
        input.value = code;
        document.body.append(input);
        input.select();
        const ok = document.execCommand("copy");
        input.remove();
        if (!ok) throw Error();
      }
      setCopied(true);
      setError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
    }
  };
  return (
    <span className="copy-code">
      <code>{code}</code>
      <Button
        kind="secondary small"
        icon={copied ? "check" : "copy"}
        onClick={copy}
      >
        {copied ? "Código copiado" : "Copiar código"}
      </Button>
      {error && (
        <span className="small-copy" role="status">
          Selecione e copie o código acima.
        </span>
      )}
    </span>
  );
}
function Comments({ membership, items, onUpdate, readOnly = false }) {
  const { session } = useApp();
  const [body, setBody] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(null),
    requestId = useRef(makeId());
  const submit = async (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const data = await api("/members/" + membership.id + "/comments", {
        body,
        requestId: requestId.current,
      });
      onUpdate(data.comments);
      setBody("");
      requestId.current = makeId();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="comments">
      <h2>Comentários individuais</h2>
      <p>Orientações do professor e respostas do aluno.</p>
      <div className="conversation">
        {items.length ? (
          items.map((c) => (
            <article
              className={
                c.role === "student" ? "student-message" : "teacher-message"
              }
              key={c.id}
            >
              <Avatar name={c.name} />
              <div>
                <p className="comment-meta">
                  {c.name} · {date(c.created)}
                </p>
                <div className="comment-bubble">{c.body}</div>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-conversation">
            <Icon name="message" />
            <p>
              A conversa começa aqui.{" "}
              {session.role === "teacher"
                ? "Envie uma orientação para este aluno."
                : "Você pode tirar dúvidas sobre suas situações com o professor."}
            </p>
          </div>
        )}
      </div>
      {!readOnly && (
        <form onSubmit={submit}>
          <Field
            label={
              session.role === "teacher" ? "Nova orientação" : "Sua resposta"
            }
            name="comment"
          >
            <textarea
              id="comment"
              value={body}
              onChange={(e) => {
                if (error) {
                  requestId.current = makeId();
                  setError(null);
                }
                setBody(e.target.value);
              }}
              maxLength={2000}
              required
              placeholder={
                session.role === "teacher"
                  ? "Escreva um comentário para o aluno..."
                  : "Escreva sua resposta..."
              }
              rows={4}
            />
          </Field>
          <div className="composer-footer">
            <div>
              <ErrorText error={error} />
              {error && <p className="small-copy">Seu texto foi mantido.</p>}
              <span className="muted small-copy">
                {body.length}/2.000 caracteres
              </span>
            </div>
            <Button type="submit" loading={busy} disabled={!body.trim()}>
              {error
                ? "Tentar enviar novamente"
                : session.role === "teacher"
                  ? "Enviar comentário"
                  : "Enviar resposta"}
            </Button>
          </div>
        </form>
      )}
      {readOnly && (
        <p className="notice">
          Conversa arquivada. O aluno não está mais nesta turma.
        </p>
      )}
    </section>
  );
}
export function MyClass() {
  const { ask, refresh } = useApp(),
    state = useLoad("/my-class");
  const [code, setCode] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(null);
  const join = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api("/my-class/join", { code });
      state.reload();
      await refresh();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  const leave = async () => {
    if (
      !(await ask(
        "Sair da turma?",
        "Seu progresso nos módulos será mantido. O professor poderá consultar apenas os registros do período em que você participou desta turma.",
        "Sair da turma",
      ))
    )
      return;
    setBusy(true);
    try {
      await api("/my-class/leave", {});
      state.reload();
      await refresh();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Title
        title="Minha turma"
        description="Aprenda com o acompanhamento do seu professor."
      />
      <LoadBoundary {...state}>
        {state.data?.membership ? (
          <>
            <div className="class-banner">
              <span className="icon-disc">
                <Icon name="users" size={34} />
              </span>
              <div>
                <h2>{state.data.membership.name}</h2>
                <p>Professor: {state.data.membership.teacher_name}</p>
                <p>
                  Você participa desde {date(state.data.membership.joined)}.
                </p>
              </div>
              <Button kind="secondary" onClick={leave} loading={busy}>
                Sair da turma
              </Button>
            </div>
            <ErrorText error={error} />
            <Comments
              membership={state.data.membership}
              items={state.data.comments}
              onUpdate={(items) =>
                state.setData({ ...state.data, comments: items })
              }
            />
          </>
        ) : (
          <section className="join-class">
            <span className="icon-disc">
              <Icon name="users" size={42} />
            </span>
            <h2>Você ainda não está em uma turma</h2>
            <p>
              Peça o código ao seu professor para entrar. Seu progresso nos
              módulos continua salvo.
            </p>
            <form onSubmit={join}>
              <Field
                label="Código da turma"
                name="classCode"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={12}
                placeholder="Ex.: DSA26B"
                autoComplete="off"
                required
                error={error?.message}
              />
              <Button
                type="submit"
                loading={busy}
                icon="right"
                className="full"
              >
                Entrar na turma
              </Button>
            </form>
            <p className="small-copy muted">
              Você pode continuar estudando sem participar de uma turma.
            </p>
          </section>
        )}
      </LoadBoundary>
    </>
  );
}
export function Classes() {
  const { go } = useApp(),
    state = useLoad("/classes");
  const [open, setOpen] = useState(false),
    [name, setName] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(null);
  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const cl = await api("/classes", { name });
      setOpen(false);
      go("turmas/" + cl.id);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Title
        title="Minhas turmas"
        description="Acompanhe a aprendizagem dos seus alunos nos módulos."
        actions={
          !!state.data?.classes.length && (
            <Button icon="plus" onClick={() => setOpen(true)}>
              Criar nova turma
            </Button>
          )
        }
      />
      <LoadBoundary {...state}>
        {state.data?.classes.length ? (
          <div className="classes-grid">
            {state.data.classes.map((cl) => (
              <article className="class-card" key={cl.id}>
                <span className="icon-disc">
                  <Icon name="users" size={30} />
                </span>
                <h2>{cl.name}</h2>
                <p>
                  {cl.students}{" "}
                  {cl.students === 1 ? "aluno atual" : "alunos atuais"}
                </p>
                <p>
                  Código: <code>{cl.code}</code>
                </p>
                <Button
                  className="full"
                  kind="secondary"
                  icon="right"
                  onClick={() => go("turmas/" + cl.id)}
                >
                  Ver turma
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <div className="classes-empty">
            <Empty
              icon="users"
              title="Você ainda não criou nenhuma turma"
              action={
                <>
                  <Button icon="plus" onClick={() => setOpen(true)}>
                    Criar minha primeira turma
                  </Button>
                  <p className="empty-code-note">
                    <Icon name="lock" size={19} />O código de acesso será gerado
                    automaticamente.
                  </p>
                </>
              }
            >
              Crie uma turma e compartilhe o código com seus alunos para
              acompanhar o progresso deles nos módulos.
            </Empty>
          </div>
        )}
      </LoadBoundary>
      {open && (
        <Dialog title="Criar nova turma" close={() => setOpen(false)}>
          <p>
            Escolha um nome. O código de acesso será gerado automaticamente.
          </p>
          <form onSubmit={create}>
            <Field
              label="Nome da turma"
              name="className"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: 3º DS — Turma A"
              error={error?.message}
              maxLength={100}
              required
              autoFocus
            />
            <div className="modal-actions">
              <Button
                kind="secondary"
                type="button"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" loading={busy}>
                Criar turma
              </Button>
            </div>
          </form>
        </Dialog>
      )}
    </>
  );
}
export function ClassRoster({ id }) {
  const { go } = useApp(),
    state = useLoad("/classes/" + id);
  const [tab, setTab] = useState("active"),
    [page, setPage] = useState(0);
  const d = state.data,
    members =
      d?.members.filter((m) => (tab === "active" ? !m.left_at : !!m.left_at)) ??
      [],
    size = 6;
  return (
    <>
      <Back to="turmas">Voltar às turmas</Back>
      <LoadBoundary {...state}>
        {d && (
          <>
            <Title title={d.class.name} />
            <div className="class-code-line">
              <span>Código de acesso:</span>
              <CopyCode code={d.class.code} />
              <span className="count-separator">
                {d.members.filter((m) => !m.left_at).length}{" "}
                {d.members.filter((m) => !m.left_at).length === 1
                  ? "aluno atual"
                  : "alunos atuais"}
              </span>
            </div>
            <div
              className="tabs"
              role="tablist"
              aria-label="Participantes da turma"
            >
              {[
                ["active", "Alunos atuais"],
                ["former", "Histórico de saídas"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  role="tab"
                  aria-selected={tab === value}
                  onClick={() => {
                    setTab(value);
                    setPage(0);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            {members.length ? (
              <>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Aluno</th>
                        <th>
                          {tab === "active"
                            ? "Módulo atual"
                            : "Último módulo registrado"}
                        </th>
                        <th>{tab === "active" ? "Nível" : "Saída"}</th>
                        <th>Módulos concluídos</th>
                        <th>Acompanhamento</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members
                        .slice(page * size, page * size + size)
                        .map((m) => (
                          <tr key={m.id}>
                            <td>
                              <span className="inline">
                                <Avatar name={m.name} />
                                {m.name}
                              </span>
                            </td>
                            <td>{m.current?.title}</td>
                            <td>
                              {tab === "active"
                                ? (m.current?.levels.find(
                                    (l) => !l.passed && !l.optional,
                                  )?.number ?? 6)
                                : date(m.left_at)}
                            </td>
                            <td>{m.totalModules} de 6</td>
                            <td>
                              <Button
                                kind="secondary small"
                                onClick={() => go("aluno/" + m.id)}
                                icon="right"
                              >
                                Ver acompanhamento
                              </Button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                <div className="pagination">
                  <p>
                    Exibindo {Math.min(page * size + 1, members.length)}–
                    {Math.min(page * size + size, members.length)} de{" "}
                    {members.length} {members.length === 1 ? "aluno" : "alunos"}
                  </p>
                  <div className="inline">
                    <Button
                      kind="secondary small"
                      disabled={!page}
                      onClick={() => setPage((p) => p - 1)}
                    >
                      Anterior
                    </Button>
                    <Button
                      kind="secondary small"
                      disabled={(page + 1) * size >= members.length}
                      onClick={() => setPage((p) => p + 1)}
                      icon="right"
                    >
                      Próxima
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <Empty
                icon="users"
                title={
                  tab === "active"
                    ? "Sua turma ainda não tem alunos"
                    : "Nenhuma saída registrada"
                }
              >
                {tab === "active"
                  ? "Compartilhe o código acima para os alunos entrarem nesta turma."
                  : "Os alunos que saírem aparecerão aqui com o histórico do período em que participaram."}
              </Empty>
            )}
            {tab === "former" && (
              <div className="notice">
                <Icon name="alert" />
                Os registros são preservados até a saída. Novas atividades do
                aluno não aparecem neste histórico.
              </div>
            )}
          </>
        )}
      </LoadBoundary>
    </>
  );
}
export function StudentDetail({ id }) {
  const state = useLoad("/members/" + id);
  const [tab, setTab] = useState("modules"),
    [moduleId, setModuleId] = useState(null),
    [level, setLevel] = useState(null),
    [selected, setSelected] = useState(null);
  const d = state.data,
    m = d?.progress.modules.find((m) => m.id === moduleId);
  return (
    <LoadBoundary {...state}>
      {d && (
        <>
          <Back to={"turmas/" + d.membership.class}>Voltar aos alunos</Back>
          <div className="student-heading">
            <Avatar name={d.student.name} size="large" />
            <Title
              title={d.student.name}
              description="Acompanhamento dos módulos e das tentativas."
            />
          </div>
          {d.archived && (
            <div className="notice">
              <Icon name="lock" />
              Histórico preservado até {date(d.membership.left_at)}. Este aluno
              não faz mais parte da turma.
            </div>
          )}
          <div className="tabs" role="tablist" aria-label="Acompanhamento">
            <button
              role="tab"
              aria-selected={tab === "modules"}
              onClick={() => setTab("modules")}
            >
              Módulos
            </button>
            <button
              role="tab"
              aria-selected={tab === "comments"}
              onClick={() => setTab("comments")}
            >
              Comentários
            </button>
          </div>
          {tab === "comments" ? (
            <Comments
              membership={d.membership}
              items={d.comments}
              onUpdate={(items) => state.setData({ ...d, comments: items })}
              readOnly={d.archived}
            />
          ) : selected ? (
            <>
              <button
                className="text-button back"
                onClick={() => setSelected(null)}
              >
                <Icon name="left" />
                Voltar às tentativas
              </button>
              <Title
                title={"Tentativa do nível " + selected.level}
                description={m.title + " · " + date(selected.finished)}
              />
              <div className="result-summary">
                <strong className="big-score">
                  {selected.correct}/{selected.total} · {selected.percentage}%
                </strong>
                <Badge kind={selected.passed ? "easy" : "medium"}>
                  {selected.passed ? "Meta atingida" : "Abaixo da meta"}
                </Badge>
              </div>
              <Review result={selected} />
            </>
          ) : moduleId ? (
            <>
              <button
                className="text-button back"
                onClick={() => {
                  setModuleId(null);
                  setLevel(null);
                }}
              >
                <Icon name="left" />
                Todos os módulos
              </button>
              <Title
                title={m.title}
                description={
                  m.mainCompleted + " de 6 níveis principais concluídos"
                }
              />
              <div className="teacher-levels">
                {m.levels.map((l) => (
                  <button
                    key={l.number}
                    className={level === l.number ? "current" : ""}
                    onClick={() => setLevel(l.number)}
                  >
                    <span className="number small">{l.number}</span>
                    <strong>Nível {l.number}</strong>
                    <Badge>{l.difficulty}</Badge>
                    <span>
                      {l.passed
                        ? "Concluído"
                        : l.unlocked
                          ? "Disponível"
                          : "Bloqueado"}
                    </span>
                    <Icon name="chevron" />
                  </button>
                ))}
              </div>
              {level && (
                <>
                  <h2 className="section-heading">
                    Tentativas do nível {level}
                  </h2>
                  <p>Tentativas concluídas durante o vínculo com esta turma.</p>
                  {d.progress.rounds.filter(
                    (r) => r.module === moduleId && r.level === level,
                  ).length ? (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Data</th>
                            <th>Resultado</th>
                            <th>Situação</th>
                            <th>Ação</th>
                          </tr>
                        </thead>
                        <tbody>
                          {d.progress.rounds
                            .filter(
                              (r) => r.module === moduleId && r.level === level,
                            )
                            .map((r) => (
                              <tr key={r.id}>
                                <td>{date(r.finished)}</td>
                                <td>
                                  {r.correct}/{r.total} · {r.percentage}%
                                </td>
                                <td>
                                  <Badge kind={r.passed ? "easy" : "medium"}>
                                    {r.passed
                                      ? "Meta atingida"
                                      : "Abaixo da meta"}
                                  </Badge>
                                </td>
                                <td>
                                  <Button
                                    kind="secondary"
                                    onClick={() => setSelected(r)}
                                  >
                                    Revisar respostas
                                  </Button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <Empty title="Nenhuma tentativa neste período">
                      As tentativas concluídas enquanto o aluno participa da
                      turma aparecem aqui.
                    </Empty>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              <div className="progress-summary">
                <div>
                  <strong>{d.progress.totalMain} de 36</strong>
                  <p>níveis principais concluídos</p>
                </div>
                <div>
                  <strong>{d.progress.totalModules} de 6</strong>
                  <p>módulos concluídos</p>
                </div>
              </div>
              <div className="module-list">
                {d.progress.modules.map((m) => (
                  <div className="module-row" key={m.id}>
                    <span className="icon-disc">
                      <Icon name={m.icon} />
                    </span>
                    <div className="grow">
                      <h2>{m.title}</h2>
                      <p>
                        {m.mainCompleted}/6 níveis principais ·{" "}
                        {m.optionalCompleted}/2 Coringas
                      </p>
                    </div>
                    <Badge
                      kind={m.completed ? "easy" : m.available ? "medium" : ""}
                    >
                      {m.completed
                        ? "Concluído"
                        : m.available
                          ? "Em andamento"
                          : "Não iniciado"}
                    </Badge>
                    <Button
                      kind="secondary"
                      onClick={() => setModuleId(m.id)}
                      icon="right"
                    >
                      Ver níveis
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </LoadBoundary>
  );
}
