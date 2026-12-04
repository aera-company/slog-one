import type { ButtonHTMLAttributes, ReactNode } from "react";

/* ---------- Selo de simulação: todo número/ação fictícia é identificado ---------- */
export function SimBadge({ children = "Simulação · dados fictícios", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`label-mono inline-flex items-center gap-2 rounded-full border border-line-strong px-2.5 py-1 text-muted ${className}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

/* ---------- Tag de status ---------- */
type Tone = "neutral" | "ok" | "warn" | "alert" | "accent";
const TONE: Record<Tone, string> = {
  neutral: "border-line-strong text-muted",
  ok: "border-ok/50 text-ok",
  warn: "border-warn/50 text-warn",
  alert: "border-alert/50 text-alert",
  accent: "border-accent/60 text-accent-text",
};
export function Tag({ tone = "neutral", children, className = "" }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={`label-mono inline-flex items-center whitespace-nowrap rounded-sm border px-2 py-0.5 ${TONE[tone]} ${className}`}>
      {children}
    </span>
  );
}

/* ---------- Botão de ação (elemento <button>) ---------- */
type BtnVariant = "primary" | "outline" | "ghost";
const BTN: Record<BtnVariant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-110",
  outline: "border border-line-strong text-foreground hover:border-foreground hover:bg-surface-2",
  ghost: "text-muted hover:text-foreground hover:bg-surface-2",
};
export function Btn({
  variant = "outline",
  className = "",
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${BTN[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

/* ---------- Link com cara de botão ---------- */
export function LinkBtn({
  href,
  variant = "outline",
  children,
  className = "",
}: {
  href: string;
  variant?: BtnVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors duration-150 ${BTN[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/* ---------- Controle segmentado acessível (radiogroup) ---------- */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`inline-flex flex-wrap gap-1 rounded-md border border-line p-1 ${className}`}>
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.id)}
            className={`min-h-9 rounded-[4px] px-3 text-sm transition-colors ${
              active ? "bg-foreground text-background" : "text-muted hover:bg-surface-2 hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Indicador numérico ---------- */
export function Stat({
  value,
  label,
  hint,
  tone,
}: {
  value: ReactNode;
  label: string;
  hint?: ReactNode;
  tone?: "accent" | "ok" | "warn" | "alert";
}) {
  const color =
    tone === "accent" ? "text-accent-text" : tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : tone === "alert" ? "text-alert" : "";
  return (
    <div className="flex flex-col gap-1 border-t border-line pt-3">
      <span className={`text-3xl font-semibold tracking-tight tabular-nums md:text-4xl ${color}`}>{value}</span>
      <span className="text-sm text-muted">{label}</span>
      {hint && <span className="label-mono text-muted/80">{hint}</span>}
    </div>
  );
}

/* ---------- Barra de progresso ---------- */
export function Meter({ value, label, className = "" }: { value: number; label: string; className?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={`h-1.5 w-full overflow-hidden rounded-full bg-surface-2 ${className}`}
    >
      <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---------- Painel ---------- */
export function Panel({ children, className = "", as: As = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" | "aside" }) {
  return <As className={`rounded-lg border border-line bg-surface ${className}`}>{children}</As>;
}

/* ---------- Rótulo de campo ---------- */
export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="label-mono mb-1.5 block text-muted">
      {children}
    </label>
  );
}
