import {createPractice} from './practice-api.js';
let demoApi;
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  IconBook, IconUserCircle, IconLayoutGrid, IconClock, IconVideo, IconChevronDown,
  IconSitemap, IconWifi, IconCloud, IconCode, IconCpu, IconStack2, IconClipboardCheck, IconFingerprint,
  IconHome,
  IconMap,
  IconUsers,
  IconLogout,
  IconMail,
  IconMessage,
  IconLock,
  IconQrcode,
  IconPhone,
  IconArrowRight,
  IconArrowLeft,
  IconCheck,
  IconX,
  IconAlertCircle,
  IconChevronRight,
  IconEye,
  IconEyeOff,
  IconSchool,
  IconPresentation,
  IconCopy,
  IconPlus,
  IconArrowsShuffle,
  IconPlayerPlay,
  IconPlayerStop,
  IconLoader2,
  IconChartBar,
  IconTarget,
  IconFileText,
  IconRefresh,
  IconSearch,
  IconShieldCheck,
  IconMapPin,
  IconSettings,
  IconTrash,
  IconDeviceDesktop,
} from "@tabler/icons-react";
const icons = {
  book: IconBook, user: IconUserCircle, grid: IconLayoutGrid, clock: IconClock, video: IconVideo, down: IconChevronDown,
  network: IconSitemap, wifi: IconWifi, cloud: IconCloud, code: IconCode, cpu: IconCpu, layers: IconStack2, clipboard: IconClipboardCheck, fingerprint: IconFingerprint,
  home: IconHome,
  map: IconMap,
  users: IconUsers,
  logout: IconLogout,
  mail: IconMail,
  message: IconMessage,
  lock: IconLock,
  qr: IconQrcode,
  phone: IconPhone,
  right: IconArrowRight,
  left: IconArrowLeft,
  check: IconCheck,
  x: IconX,
  alert: IconAlertCircle,
  chevron: IconChevronRight,
  eye: IconEye,
  eyeoff: IconEyeOff,
  student: IconSchool,
  teacher: IconPresentation,
  copy: IconCopy,
  plus: IconPlus,
  shuffle: IconArrowsShuffle,
  play: IconPlayerPlay,
  stop: IconPlayerStop,
  loader: IconLoader2,
  chart: IconChartBar,
  target: IconTarget,
  file: IconFileText,
  refresh: IconRefresh,
  search: IconSearch,
  shield: IconShieldCheck,
  pin: IconMapPin,
  settings: IconSettings,
  trash: IconTrash,
  device: IconDeviceDesktop,
};
export function Icon({ name, size = 22, ...p }) {
  const C = icons[name] ?? IconFileText;
  return <C size={size} stroke={1.8} aria-hidden="true" {...p} />;
}
export const Context = createContext(null),
  useApp = () => useContext(Context);
let csrfToken = null;
export const setCsrf = (value) => {
  csrfToken = value;
};
export async function api(path, body) {
  let res;
  try {
    res = await (demoApi ??= createPractice(localStorage))(path,body,body!==undefined); /* local demo */

  } catch {
    throw Error(
      "Não foi possível conectar. Confira sua conexão e tente novamente.",
    );
  }
  let data;
  try {
    data = await res.json();
  } catch {
    throw Error("Não foi possível carregar a resposta. Tente novamente.");
  }
  if (!res.ok)
    throw Object.assign(
      Error(data.error ?? "Não foi possível concluir a ação."),
      { status: res.status, field: data.field },
    );
  return data;
}
export const requestId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, "0"),
  )
    .join("")
    .replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, "$1-$2-$3-$4-$5");
export const date = (n) => new Date(n).toLocaleDateString("pt-BR");
export function Logo() {
  return <span className="logo wordmark" role="img" aria-label="Cyber Academy — Aprenda para se proteger"><img className="brand-mark" src="/brand/cyber-academy-mark.svg" alt="" width="40" height="45"/><span><strong>cyber<span>academy</span></strong><small>APRENDA PARA SE PROTEGER</small></span></span>;
}
export function Avatar({ name, size = "" }) {
  return (
    <span className={"avatar " + size}>
      {name
        ?.split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "CA"}
    </span>
  );
}
export function Badge({ children, kind }) {
  const cls =
    kind ??
    { Fácil: "easy", Médio: "medium", Difícil: "hard", Coringa: "wild" }[
      children
    ];
  return (
    <span className={"badge " + (cls ?? "")}>
      {cls === "wild" && <Icon name="shuffle" size={16} />} {children}
    </span>
  );
}
export function Button({ children, kind = "", icon, loading, ...p }) {
  return (
    <button
      {...p}
      disabled={p.disabled || loading}
      className={"button " + kind + " " + (p.className ?? "")}
    >
      {loading && <Icon name="loader" className="spin" size={19} />}
      <span>{children}</span>
      {icon && !loading && <Icon name={icon} size={20} />}
    </button>
  );
}
export function Back({ to, children }) {
  const { go } = useApp();
  return (
    <button className="text-button back" onClick={() => go(to)}>
      <Icon name="left" />
      {children ?? "Voltar"}
    </button>
  );
}
export function ErrorText({ error }) {
  return error ? (
    <p role="alert" className="field-error">
      <Icon name="alert" size={18} />
      <span>{typeof error === "string" ? error : error.message}</span>
    </p>
  ) : null;
}
export function Field({ label, error, children, ...p }) {
  const inputId = p.id ?? p.name;
  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      {children ?? (
        <input
          {...p}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? inputId + "-error" : undefined}
        />
      )}
      <div id={inputId + "-error"}>
        <ErrorText error={error} />
      </div>
    </div>
  );
}
export function PasswordField({ label = "Senha", error, ...p }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label} name={p.name} error={error}>
      <div className={"password " + (error ? "invalid" : "")}>
        <input
          {...p}
          id={p.name}
          type={visible ? "text" : "password"}
          aria-invalid={!!error}
          aria-describedby={error ? p.name + "-error" : undefined}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
        >
          <Icon name={visible ? "eyeoff" : "eye"} />
        </button>
      </div>
    </Field>
  );
}
export function Progress({ value = 0 }) {
  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="Progresso"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: Math.max(0, Math.min(100, value)) + "%" }} />
    </div>
  );
}
export function Loading() {
  return (
    <div className="loading" role="status">
      <Icon name="loader" className="spin" />
      Carregando...
    </div>
  );
}
export function Empty({ icon = "file", title, children, action }) {
  return (
    <div className="empty">
      <span className="icon-disc">
        <Icon name={icon} size={35} />
      </span>
      <h2>{title}</h2>
      <div className="empty-copy">{children}</div>
      {action}
    </div>
  );
}
export function Title({ title, description, actions }) {
  return (
    <div className="title-row">
      <div>
        <h1>{title}</h1>
        {description && <p className="lead">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
export function useLoad(path, dep = "") {
  const [data, setData] = useState(null),
    [error, setError] = useState(null),
    [version, setVersion] = useState(0);
  useEffect(() => {
    let alive = true;
    setError(null);
    setData(null);
    api(path)
      .then((x) => alive && setData(x))
      .catch((e) => alive && setError(e));
    return () => {
      alive = false;
    };
  }, [path, dep, version]);
  return {
    data,
    error,
    setData,
    setError,
    reload: () => setVersion((v) => v + 1),
  };
}
export function LoadBoundary({ data, error, reload, children }) {
  if (error)
    return (
      <Empty icon="alert" title="Não foi possível carregar">
        <ErrorText error={error} />
        <Button onClick={reload}>Tentar novamente</Button>
      </Empty>
    );
  if (!data) return <Loading />;
  return children;
}
export function Dialog({ title, children, close, footer }) {
  const ref = useRef(null);
  const closeRef = useRef(close);closeRef.current = close;
  useEffect(() => {
    const before = document.activeElement;
    ref.current?.focus();
    const handler = (e) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab") {
        const nodes = [
            ...ref.current.querySelectorAll("button,input,textarea,[href]"),
          ].filter((e) => !e.disabled),
          first = nodes[0],
          last = nodes.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      before?.focus();
    };
  }, []);
  return (
    <div className="modal-backdrop">
      <section
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="modal"
      >
        <button className="close" onClick={close} aria-label="Fechar">
          <Icon name="x" />
        </button>
        <h2>{title}</h2>
        {children}
        {footer && <div className="modal-actions">{footer}</div>}
      </section>
    </div>
  );
}
