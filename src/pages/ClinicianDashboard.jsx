import { Link } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Card, EmptyState, Notice, StatusPill } from "../components/ui.jsx";

export default function ClinicianDashboard() {
  const { user, conversations } = useSession();
  const incoming = conversations.filter((item) => item.status === "awaiting");
  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-r from-[#d7ebfb] via-[#eaf4fc] to-[#f7fbff] px-5 py-6">
        <p className="text-sm font-semibold text-brand">Healthcare professional portal</p>
        <h1 className="mt-1 text-3xl font-bold text-navy">Welcome to SIKIKA, {user.name}.</h1>
        <p className="mt-2 text-slate-600">Review demonstration messages, reply in text, and confirm what was understood.</p>
      </section>
      <Notice tone="demo">Demonstration records only. No real patient information is shown.</Notice>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-slate-500">Incoming</p><p className="mt-2 text-3xl font-bold text-navy">{incoming.length}</p></Card>
        <Card><p className="text-sm text-slate-500">All demo conversations</p><p className="mt-2 text-3xl font-bold text-navy">{conversations.length}</p></Card>
        <Card><p className="text-sm text-slate-500">Role</p><p className="mt-2 text-xl font-bold text-navy">Clinician</p></Card>
      </div>
      <Card>
        <h2 className="text-xl font-bold text-navy">Incoming patient messages</h2>
        <div className="mt-3 space-y-2">
          {incoming.length === 0 && <EmptyState title="No incoming messages" body="New patient messages will appear here." />}
          {incoming.map((item) => (
            <Link key={item.id} to={`/clinician/conversations/${item.id}`} className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3">
              <div>
                <p className="font-semibold text-navy">{item.messages[0]?.text}</p>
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
