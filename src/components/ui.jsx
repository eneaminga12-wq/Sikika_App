export function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-sm font-bold text-white">S</span>
      <span className={`text-lg font-bold tracking-wide ${light ? "text-white" : "text-navy"}`}>SIKIKA</span>
    </span>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-brand text-white hover:bg-[#125889]",
    secondary: "bg-mist text-navy hover:bg-[#d9ebf8]",
    ghost: "bg-white text-navy border border-slate-200 hover:bg-paper",
    danger: "bg-white text-red-700 border border-red-200 hover:bg-red-50",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "" }) {
  return <section className={`card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</section>;
}

export function Field({ label, children }) {
  return (
    <label className="block text-sm font-medium text-navy">
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

export function Input(props) {
  return (
    <input
      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-navy outline-none focus:border-brand"
      {...props}
    />
  );
}

export function Notice({ children, tone = "info" }) {
  const tones = {
    info: "border-mist bg-mist text-navy",
    warn: "border-amber-200 bg-amber-50 text-amber-900",
    demo: "border-emerald-200 bg-emerald-50 text-emerald-950",
  };
  return <p className={`rounded-xl border px-3 py-2 text-sm ${tones[tone]}`}>{children}</p>;
}

export function EmptyState({ title, body }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-paper px-4 py-8 text-center">
      <p className="font-semibold text-navy">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{body}</p>
    </div>
  );
}
