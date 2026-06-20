/* ─── Shared Admin Form Controls ─────────────────────────────────────────
   Design system components used across all admin panels.
   All components are RTL-aware and use the CSS variable design tokens.
──────────────────────────────────────────────────────────────────────── */

export function Field({ label, hint, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-[var(--ink)]">
      <span className="text-[var(--ink-2)]">{label}</span>
      {children}
      {hint ? (
        <span className="text-xs font-normal text-[var(--ink-muted)]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function Input(props) {
  return (
    <input
      {...props}
      className="h-10  w-full rounded-lg border border-[var(--border)] bg-white px-3 text-sm text-[var(--ink)] shadow-[var(--shadow-sm)] outline-none transition-all placeholder:text-[var(--ink-faint)] hover:border-[var(--border-strong)] focus:border-[var(--blue)] focus:ring-3 focus:ring-[var(--blue-soft)] disabled:cursor-not-allowed disabled:bg-[var(--surface-2)] disabled:opacity-60"
    />
  );
}

export function Select(props) {
  return (
    <select
      {...props}
      className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[var(--border)] bg-white px-3 text-sm text-[var(--ink)] shadow-[var(--shadow-sm)] outline-none transition-all hover:border-[var(--border-strong)] focus:border-[var(--blue)] focus:ring-3 focus:ring-[var(--blue-soft)] disabled:cursor-not-allowed disabled:bg-[var(--surface-2)] disabled:opacity-60"
    />
  );
}

export function Textarea(props) {
  return (
    <textarea
      {...props}
      className="min-h-24 w-full resize-y rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 text-sm text-[var(--ink)] shadow-[var(--shadow-sm)] outline-none transition-all placeholder:text-[var(--ink-faint)] hover:border-[var(--border-strong)] focus:border-[var(--blue)] focus:ring-3 focus:ring-[var(--blue-soft)] disabled:cursor-not-allowed disabled:bg-[var(--surface-2)] disabled:opacity-60"
    />
  );
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue-soft)] disabled:cursor-not-allowed disabled:opacity-50 select-none";

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-sm",
  };

  const variants = {
    primary:
      "bg-[var(--blue)] text-white shadow-[var(--shadow-sm)] hover:bg-[var(--blue-dark)] active:scale-[0.98]",
    secondary:
      "border border-[var(--border)] bg-white text-[var(--ink-2)] shadow-[var(--shadow-sm)] hover:border-[var(--blue)] hover:text-[var(--blue-ink)] hover:bg-[var(--blue-soft)]",
    danger:
      "bg-[var(--red)] text-white shadow-[var(--shadow-sm)] hover:bg-[var(--red-dark)] active:scale-[0.98]",
    ghost:
      "text-[var(--ink-muted)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)]",
  };

  return (
    <button
      {...props}
      type={type}
      className={`${base} ${sizes[size] ?? sizes.md} ${variants[variant] ?? variants.primary}`}
    >
      {children}
    </button>
  );
}

export function IconButton({ children, tone = "default", ...props }) {
  const styles =
    tone === "danger"
      ? "border-red-200 bg-[var(--red-soft)] text-[var(--red)] hover:bg-[var(--red)] hover:text-white hover:border-[var(--red)]"
      : "border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--blue)] hover:text-[var(--blue-ink)] hover:bg-[var(--blue-soft)]";

  return (
    <button
      {...props}
      type="button"
      className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold shadow-[var(--shadow-sm)] transition-all disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}
    >
      {children}
    </button>
  );
}

export function Notice({ type = "info", children }) {
  const styles = {
    error: "border-red-200 bg-[var(--red-soft)] text-[var(--red-ink)]",
    success: "border-green-200 bg-[var(--green-soft)] text-[var(--green-ink)]",
    warning: "border-amber-200 bg-[var(--amber-soft)] text-[var(--amber-ink)]",
    info: "border-blue-200 bg-[var(--blue-soft)] text-[var(--blue-ink)]",
  };

  const icons = {
    error: "✕",
    success: "✓",
    warning: "!",
    info: "i",
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-6 ${styles[type] ?? styles.info}`}
    >
      <span className="  mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-current/15 text-[0.6rem] font-bold">
        {icons[type]}
      </span>
      <span>{children}</span>
    </div>
  );
}

export function Panel({ title, description, eyebrow, action, children }) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-white shadow-[var(--shadow)]">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 h-5 w-1 shrink-0 rounded-full bg-[var(--blue)]" />
          <div>
            {eyebrow ? (
              <p className="  mb-1 text-[0.65rem] font-semibold uppercase tracking-widest text-[var(--blue)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="text-base font-bold text-[var(--ink)]">{title}</h2>
            {description ? (
              <p className="mt-0.5 text-xs leading-5 text-[var(--ink-muted)]">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StampTag({ children }) {
  return <span className="stamp-tag  ">{children}</span>;
}

export function EmptyState({ icon, children }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-2)] px-6 py-10 text-center">
      {icon ? (
        <span className="mb-3 text-3xl opacity-30">{icon}</span>
      ) : (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-3)]">
          <svg
            className="h-5 w-5 text-[var(--ink-faint)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4"
            />
          </svg>
        </div>
      )}
      <p className="text-sm text-[var(--ink-muted)]">{children}</p>
    </div>
  );
}

export function Badge({ children, variant = "default" }) {
  const variants = {
    default:
      "bg-[var(--surface-3)] text-[var(--ink-2)] border border-[var(--border)]",
    blue: "bg-[var(--blue-soft)] text-[var(--blue-ink)] border border-blue-200",
    green:
      "bg-[var(--green-soft)] text-[var(--green-ink)] border border-green-200",
    red: "bg-[var(--red-soft)] text-[var(--red-ink)] border border-red-200",
    amber:
      "bg-[var(--amber-soft)] text-[var(--amber-ink)] border border-amber-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${variants[variant] ?? variants.default}`}
    >
      {children}
    </span>
  );
}

export function Divider({ label }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px flex-1 bg-[var(--border)]" />
      {label ? (
        <span className="text-xs text-[var(--ink-faint)]">{label}</span>
      ) : null}
      <div className="h-px flex-1 bg-[var(--border)]" />
    </div>
  );
}
