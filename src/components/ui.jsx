export function Logo({ light = false, tagline = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`grid h-10 w-10 place-items-center rounded-2xl ${light ? "bg-white/15 text-white" : "bg-brand text-white"}`}>
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M8 18c0-4 2-8 4-8s2 3 2 6V9c0-1.4 1-2.4 2.2-2.4S18.4 7.6 18.4 9v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.4 16V10.2c0-1.3 1-2.2 2.1-2.2s2.1.9 2.1 2.2V17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 19.5c1.4 4.2 4.4 6.5 9 6.5s7.6-2.4 8.6-6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M23 8.5c1.4.4 2.4 1.6 2.6 3.1M25.2 6.4c2 .7 3.3 2.5 3.5 4.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <span>
        <span className={`block text-lg font-bold tracking-wide ${light ? "text-white" : "text-navy"}`}>SIKIKA</span>
        {tagline && <span className={`block text-[11px] ${light ? "text-sky-100" : "text-slate-500"}`}>Kila Ishara Ina Sauti</span>}
      </span>
    </span>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }) {
  const styles = {
    primary: "bg-brand text-white shadow-sm hover:bg-[#125889]",
    secondary: "bg-mist text-navy hover:bg-[#d9ebf8]",
    ghost: "bg-white text-navy border border-slate-200 hover:bg-paper",
    danger: "bg-white text-red-700 border border-red-200 hover:bg-red-50",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "" }) {
  return <section className={`card rounded-3xl border border-white bg-white p-5 shadow-[0_10px_30px_rgba(23,43,77,0.06)] ${className}`}>{children}</section>;
}

export function PageHeader({ eyebrow, title, body }) {
  return (
    <div>
      {eyebrow && <p className="text-sm font-semibold text-brand">{eyebrow}</p>}
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-navy md:text-4xl">{title}</h1>
      {body && <p className="mt-2 max-w-2xl text-slate-600">{body}</p>}
    </div>
  );
}

export function StatusPill({ status }) {
  const tones = {
    awaiting: "bg-amber-50 text-amber-800",
    replied: "bg-mist text-brand",
    confirmed: "bg-emerald-50 text-emerald-800",
  };
  const labels = {
    awaiting: "Delivered · awaiting reply",
    replied: "Reply received",
    confirmed: "Confirmed",
  };
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[status] || "bg-mist text-brand"}`}>
      {labels[status] || status}
    </span>
  );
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
