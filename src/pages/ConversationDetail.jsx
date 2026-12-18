import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { speakMessage } from "../speech.js";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice, PageHeader, StatusPill } from "../components/ui.jsx";

function sourceLabel(source) {
  if (source === "camera") return "Camera sign";
  if (source === "manual") return "Typed message";
  if (source === "demonstration") return "Sample message";
  if (source === "typed") return "Healthcare professional reply";
  return "Message";
}

export default function ConversationDetail({ clinician = false }) {
  const { id } = useParams();
  const { user, conversations, settings, replyToConversation, confirmConversation } = useSession();
  const conversation = conversations.find((item) => item.id === id && (clinician || item.patientId === user.id));
  const [reply, setReply] = useState("");
  const [saved, setSaved] = useState("");

  if (!conversation) {
    return (
      <Card>
        <h1 className="text-2xl font-bold text-navy">Conversation not found</h1>
        <Link className="mt-3 inline-block font-semibold text-brand" to={clinician ? "/clinician/history" : "/patient/conversations"}>
          Back to history
        </Link>
      </Card>
    );
  }

  async function sendReply(event) {
    event.preventDefault();
    const text = reply.trim();
    if (!text) return;
    await replyToConversation(conversation.id, text);
    setReply("");
    setSaved("Reply saved.");
  }

  return (
    <div className="space-y-4">
      <Link className="text-sm font-semibold text-brand" to={clinician ? "/clinician/history" : "/patient/conversations"}>
        Back
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageHeader eyebrow="Conversation" title="Conversation" body={`Messages with ${conversation.patientName}.`} />
        <StatusPill status={conversation.status} />
      </div>
      <Notice>
        {conversation.status === "awaiting" && "Delivered. Waiting for a healthcare professional to reply."}
        {conversation.status === "replied" && "A reply has been received."}
        {conversation.status === "confirmed" && "The healthcare professional confirmed this conversation."}
        {conversation.urgent ? " This message was marked urgent." : ""}
      </Notice>
      <Card>
        <div className="space-y-3">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-xl rounded-3xl px-4 py-3 ${message.role === "clinician" ? "ml-auto bg-mist" : "bg-paper"}`}
            >
              <p className="text-xs font-semibold uppercase text-slate-500">{message.role === "clinician" ? "Healthcare professional" : "Patient"}</p>
              <p className="mt-1 text-lg font-semibold text-navy">{message.text}</p>
              <p className="text-xs text-slate-500">{sourceLabel(message.source)} · {new Date(message.createdAt).toLocaleString()}</p>
              <Button className="mt-2" variant="secondary" onClick={() => speakMessage(message.text, settings.lang)}>
                Speak
              </Button>
            </div>
          ))}
        </div>
      </Card>
      {clinician && (
        <Card>
          <form className="space-y-3" onSubmit={sendReply}>
            <Field label="Text response">
              <Input value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Type a reply" />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button type="submit">Send reply</Button>
              <Button type="button" variant="secondary" onClick={() => reply && speakMessage(reply, settings.lang)}>
                Speak response
              </Button>
              <Button type="button" variant="ghost" onClick={async () => { await confirmConversation(conversation.id); setSaved("Message confirmed."); }}>
                Confirm message
              </Button>
            </div>
            {saved && <p className="text-sm text-mint">{saved}</p>}
          </form>
        </Card>
      )}
    </div>
  );
}
