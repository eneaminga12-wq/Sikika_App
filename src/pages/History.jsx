import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSession } from "../context/SessionContext.jsx";
import { Card, EmptyState, Field, Input, Notice } from "../components/ui.jsx";

export default function History({ clinician = false }) {
  const { user, conversations } = useSession();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const rows = useMemo(() => {
    return conversations.filter((item) => {
      if (!clinician && item.patientId !== user.id && item.patientName !== user.name) return false;
      if (status !== "all" && item.status !== status) return false;
      const haystack = `${item.patientName} ${item.messages.map((message) => message.text).join(" ")}`.toLowerCase();
      return haystack.includes(query.trim().toLowerCase());
    });
  }, [clinician, conversations, query, status, user]);

  const base = clinician ? "/clinician/conversations" : "/patient/conversations";

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-navy">{clinician ? "Communication history" : "My conversations"}</h1>
      <Notice tone="demo">Demonstration data. These records are fictional and stay in this browser.</Notice>
      <Card>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Search">
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages" />
          </Field>
          <Field label="Filter by status">
            <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">All</option>
              <option value="awaiting">Awaiting reply</option>
              <option value="replied">Replied</option>
              <option value="confirmed">Confirmed</option>
            </select>
          </Field>
        </div>
      </Card>
      <div className="space-y-2">
        {rows.length === 0 && <EmptyState title="No matching conversations" body="Try another search or status filter." />}
        {rows.map((item) => (
          <Link key={item.id} to={`${base}/${item.id}`} className="block">
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-navy">{item.messages[0]?.text}</p>
                  <p className="text-sm text-slate-600">{item.patientName} · {new Date(item.createdAt).toLocaleString()}</p>
                </div>
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-brand">{item.status}</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
