"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { Icon, type IconName } from "./icons";
import { btnClass, STATUS, type StatusKind } from "./status";

// ---------------------------------------------------------------- Botones

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "p" | "g" | "d" | "t";
  size?: "m" | "s";
  /** Estado «cargando» (spinner). */
  loading?: boolean;
}

export function Button({ variant = "g", size = "m", loading, className, disabled, children, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      type={rest.type ?? "button"}
      className={btnClass(variant, size, className)}
      disabled={disabled}
      aria-busy={loading || undefined}
    >
      {children}
    </button>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
  size?: number;
  on?: boolean;
}

export function IconButton({ icon, label, size = 14, on, className, ...rest }: IconButtonProps) {
  return (
    <button {...rest} type={rest.type ?? "button"} aria-label={label} title={rest.title ?? label} className={["ib", on ? "ib-on" : "", className].filter(Boolean).join(" ")}>
      <Icon name={icon} size={size} />
    </button>
  );
}

// ---------------------------------------------------------------- Estados y chips

export function Status({ kind, label, size, mark, style }: { kind: StatusKind; label?: ReactNode; size?: number; mark?: string; style?: CSSProperties }) {
  const s = STATUS[kind];
  return (
    <span className={`st ${s.cls}`} style={{ fontSize: size, ...style }}>
      <span aria-hidden="true">{mark ?? s.mark}</span>
      {label ?? s.label}
    </span>
  );
}

export function Chip({ children, tone, style }: { children: ReactNode; tone?: "client" | "ink" | "run"; style?: CSSProperties }) {
  const color = tone === "client" ? "var(--client-text)" : tone === "ink" ? "var(--ink)" : tone === "run" ? "var(--st-run-text)" : undefined;
  return (
    <span className="chip" style={{ color, borderColor: tone === "client" ? "var(--client-line)" : undefined, ...style }}>
      {children}
    </span>
  );
}

export function Eyebrow({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="eyebrow" style={style}>
      {children}
    </div>
  );
}

export function CornerMarks() {
  return (
    <>
      <span className="cn tl" aria-hidden="true" />
      <span className="cn tr" aria-hidden="true" />
      <span className="cn bl" aria-hidden="true" />
      <span className="cn br" aria-hidden="true" />
    </>
  );
}

export function Panel({ children, style, className, ...rest }: HTMLAttributes<HTMLElement> & { style?: CSSProperties }) {
  return (
    <section {...rest} className={["panel", className].filter(Boolean).join(" ")} style={style}>
      {children}
    </section>
  );
}

// ---------------------------------------------------------------- Campos

export function Field({
  label,
  counter,
  max,
  error,
  prefix,
  style,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: string; counter?: boolean; max?: number; error?: boolean; prefix?: string }) {
  const id = useId();
  const len = String(rest.value ?? "").length;
  const over = max !== undefined && len > max;
  return (
    <div>
      {label ? (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <label className="lbl" htmlFor={id}>
            {label}
          </label>
          {counter && max !== undefined ? (
            <span className="mono" style={{ fontSize: 11, color: over ? "var(--st-warn)" : "var(--muted)" }}>
              {len} / {max}
            </span>
          ) : null}
        </div>
      ) : null}
      <div style={{ position: "relative" }}>
        {prefix ? (
          <span className="mono" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", fontSize: 12 }}>
            {prefix}
          </span>
        ) : null}
        <input id={id} {...rest} className={["field", over || error ? "field-err" : "", rest.className].filter(Boolean).join(" ")} style={{ ...(prefix ? { paddingLeft: 36 } : {}), ...style }} />
      </div>
    </div>
  );
}

export function TextArea({ label, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  const id = useId();
  return (
    <div>
      {label ? (
        <label className="lbl" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <textarea id={id} {...rest} className={["field", rest.className].filter(Boolean).join(" ")} />
    </div>
  );
}

// ---------------------------------------------------------------- Modal

const FOCUSABLE = 'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: ReactNode;
  width?: number;
  /** Esquinas tipo visor en el borde. */
  corners?: boolean;
  /** Halo violeta (solo en el modal de costo). */
  halo?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}

/** Modal con foco atrapado, Esc para cerrar y fundido + 8 px desde abajo. */
export function Modal({ open, onClose, title, eyebrow, width = 520, corners, halo, children, footer }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const returnTo = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement;
    const el = ref.current;
    const first = el?.querySelector<HTMLElement>("textarea,input,select") ?? el?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key !== "Tab" || !el) return;
      const nodes = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null);
      if (nodes.length === 0) return;
      const a = nodes[0];
      const b = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        b.focus();
      } else if (!e.shiftKey && document.activeElement === b) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      (returnTo.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} className="panel modal" style={{ width: `min(${width}px,100%)`, padding: 24 }}>
        {corners ? <CornerMarks /> : null}
        {halo ? (
          <div
            aria-hidden="true"
            style={{ position: "absolute", right: -80, top: -120, width: 300, height: 240, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(122,43,255,.5),transparent)", opacity: 0.5 }}
          />
        ) : null}
        <div style={{ position: "relative" }}>
          {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h2 id={titleId} style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, marginTop: 8 }}>
            {title}
          </h2>
          {children}
          {footer ? <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20 }}>{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Toasts

type ToastKind = "info" | "ok" | "warn" | "error";
interface ToastItem {
  id: number;
  kind: ToastKind;
  text: string;
  undo?: () => void;
}
interface ToastApi {
  push: (kind: ToastKind, text: string, undo?: () => void) => void;
}

const ToastCtx = createContext<ToastApi>({ push: () => {} });
export const useToast = (): ToastApi => useContext(ToastCtx);

const TOAST_STATUS: Record<ToastKind, StatusKind> = { info: "info", ok: "ok", warn: "warn", error: "deny" };

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);
  const push = useCallback((kind: ToastKind, text: string, undo?: () => void) => {
    const id = ++seq.current;
    setItems((cur) => [...cur.slice(-3), { id, kind, text, undo }]);
    setTimeout(() => setItems((cur) => cur.filter((t) => t.id !== id)), undo ? 6000 : 4000);
  }, []);
  const api = useMemo(() => ({ push }), [push]);
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="toast">
            <Status kind={TOAST_STATUS[t.kind]} label="" />
            <span style={{ fontSize: 13, flex: 1 }}>{t.text}</span>
            {t.undo ? (
              <Button
                variant="t"
                size="s"
                onClick={() => {
                  t.undo?.();
                  setItems((cur) => cur.filter((x) => x.id !== t.id));
                }}
              >
                Deshacer
              </Button>
            ) : null}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

// ---------------------------------------------------------------- Estado vacío

export function EmptyState({ icon, text, note, action }: { icon: IconName; text: string; note?: string; action?: ReactNode }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, position: "relative" }}>
      <span style={{ color: "var(--muted)" }}>
        <Icon name={icon} size={28} />
      </span>
      <p style={{ fontWeight: 600 }}>{text}</p>
      {note ? <p className="note">{note}</p> : null}
      {action}
    </div>
  );
}
