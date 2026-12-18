import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, ShieldCheck, Stethoscope } from "lucide-react";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, EmptyState, Notice, StatusPill } from "../components/ui.jsx";

export default function ClinicianDashboard() {
  const { user, conversations, listPendingClinicians, approvePendingClinician } = useSession();
  const [pending, setPending] = useState([]);
  const incoming = conversations.filter((item) => item.status === "awaiting");
  const replied = conversations.filter((item) => item.status === "replied" || item.status === "confirmed");
  const approved = user.approved !== false;

  useEffect(() => {
    if (!approved) return undefined;
    let cancelled = false;
    listPendingClinicians().then((rows) => {
      if (!cancelled) setPending(rows);
    });
    return () => {
      cancelled = true;
    };
  }, [approved, listPendingClinicians]);

  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-[#e7f3fc] px-6 py-8 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Healthcare professional</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-navy">Welcome, {user.name}</h1>
        <p className="mt-2 max-w-2xl text-lg text-slate-600">Review patient messages, reply in writing, and confirm what was understood.</p>
      </section>
      {!approved && (
        <Notice tone="warn">This healthcare professional account is waiting for approval before it can open patient conversations.</Notice>
      )}
      {approved && pending.length > 0 && (
        <Card>
          <h2 className="text-xl font-bold text-navy">Accounts waiting for approval</h2>
          <div className="mt-3 space-y-2">
            {pending.map((account) => (
              <div key={account.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#f7fafc] px-4 py-3">
                <div>
                  <p className="font-semibold text-navy">{account.name}</p>
                  <p className="text-sm text-slate-600">{account.email}</p>
                </div>
                <Button onClick={async () => {
                  await approvePendingClinician(account.id);
                  setPending((rows) => rows.filter((item) => item.id !== account.id));
                }}>
                  Approve
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="flex items-center gap-2 text-sm text-slate-500"><MessageSquare size={16} className="text-brand" /> Awaiting reply</p>
          <p className="mt-2 text-3xl font-bold text-navy">{incoming.length}</p>
        </Card>
        <Card>
          <p className="flex items-center gap-2 text-sm text-slate-500"><Stethoscope size={16} className="text-mint" /> Replied</p>
          <p className="mt-2 text-3xl font-bold text-navy">{replied.length}</p>
        </Card>
        <Card>
          <p className="flex items-center gap-2 text-sm text-slate-500"><ShieldCheck size={16} className="text-brand" /> All conversations</p>
          <p className="mt-2 text-3xl font-bold text-navy">{conversations.length}</p>
        </Card>
      </div>
      <Card>
        <h2 className="text-xl font-bold text-navy">Incoming patient messages</h2>
        <p className="mt-1 text-sm text-slate-600">Open a message to reply, speak the response, and confirm it.</p>
        <div className="mt-4 space-y-2">
          {incoming.length === 0 && <EmptyState title="No messages waiting" body="New patient messages will appear here." />}
          {incoming.map((item) => (
            <Link key={item.id} to={`/clinician/conversations/${item.id}`} className="flex items-center justify-between gap-3 rounded-2xl bg-[#f7fafc] px-4 py-3">
              <div>
                <p className="font-semibold text-navy">{item.urgent ? "Urgent · " : ""}{item.messages[0]?.text}</p>
                <p className="text-sm text-slate-600">{item.patientName} · {new Date(item.createdAt).toLocaleString()}</p>
              </div>
              <StatusPill status={item.status} />
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
