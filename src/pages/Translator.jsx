import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SIGN_IDS, gestureCopy } from "../i18n.js";
import { speakMessage, speechSupported } from "../speech.js";
import { useRecognition } from "../hooks/useRecognition.js";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice, PageHeader } from "../components/ui.jsx";
import { signDiagram } from "../diagrams.js";
import { apiMode, translateLandmarks } from "../api/client.js";

const SAMPLES = ["help", "pain", "water"];

export default function Translator() {
  const { settings, addConversation } = useSession();
  const navigate = useNavigate();
  const lang = settings.lang;
  const [output, setOutput] = useState("");
  const [source, setSource] = useState("");
  const [manual, setManual] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [statusNote, setStatusNote] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [emergency, setEmergency] = useState(false);

  const recognition = useRecognition({
    onAccepted: async (gestureId) => {
      const message = gestureCopy(lang, gestureId).message;
      setOutput(message);
      setSource("camera");
      setConfidence(null);
      setEmergency(gestureId === "emergency");
      setStatusNote("Camera sign accepted after a steady hold.");
      speakMessage(message, lang);
      if (apiMode() !== "remote") return;
      try {
        const result = await translateLandmarks({
          landmarks: recognition.lastHandsRef.current,
          gesture: gestureId,
          language: lang,
        });
        if (result?.status === "success" && typeof result.confidence === "number") {
          setConfidence(result.confidence);
          if (result.recognized_text) setOutput(result.recognized_text);
        }
      } catch {
        setStatusNote("The camera sign was accepted. The recognition service did not return a confidence score.");
      }
    },
  });

  const detectedName = recognition.detected ? gestureCopy(lang, recognition.detected).name : "None";

  const sourceLabel = useMemo(() => {
    if (source === "camera") return "Live camera sign";
    if (source === "manual") return "Manual input";
    if (source === "demonstration") return "Demonstration sample — not a camera result";
    return "No message yet";
  }, [source]);

  async function copyText() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
  }

  function useSample(id) {
    const message = gestureCopy(lang, id).message;
    setOutput(message);
    setSource("demonstration");
    setConfidence(null);
    setEmergency(false);
    setStatusNote("Demonstration sample loaded. This is not a camera prediction.");
  }

  function useManual(event) {
    event.preventDefault();
    const text = manual.trim();
    if (!text) return;
    setOutput(text);
    setSource("manual");
    setConfidence(null);
    setEmergency(false);
    setStatusNote("Manual message ready. This was typed, not recognised from the camera.");
  }

  async function confirmSend() {
    if (!output) return;
    const conversation = await addConversation({ text: output, source });
    setConfirming(false);
    navigate(`/patient/conversations/${conversation.id}`);
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="AI translator"
        title="Sign language translator"
        body="Hold one clinic sign, review the text, then confirm it before the message is saved."
      />
      <Notice tone="warn">
        Live recognition uses 11 clinic hand shapes. It is not full sign-language translation. No confidence score is shown because a trained sign-language model is not connected.
      </Notice>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-navy">Camera</h2>
            <p className="text-sm text-slate-600">
              Permission: {recognition.permission === "idle" ? "not requested" : recognition.permission}
            </p>
          </div>
          <p className="mt-1 text-sm text-slate-600">Hold one hand in front of the camera for about one second. For emergency, raise both open palms.</p>
          <div className="relative mt-3 aspect-video overflow-hidden rounded-2xl bg-navy">
            <video ref={recognition.videoRef} className="h-full w-full object-contain" playsInline muted autoPlay />
            <canvas ref={recognition.canvasRef} className="absolute inset-0 h-full w-full object-contain" />
            {recognition.cameraState !== "on" && (
              <div className="absolute inset-0 grid place-items-center text-white">Camera is off</div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={recognition.startCamera} disabled={recognition.cameraState === "on" || recognition.modelState !== "ready"}>
              Start Camera
            </Button>
            <Button variant="secondary" onClick={recognition.stopCamera} disabled={recognition.cameraState !== "on"}>
              Stop Camera
            </Button>
          </div>
          {recognition.error && <div className="mt-3"><Notice tone="warn">{recognition.error}</Notice></div>}
          {emergency && (
            <div className="mt-3">
              <Notice tone="warn">Emergency sign detected. This alert stays on this screen and does not call anyone.</Notice>
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <h2 className="text-lg font-bold text-navy">Recognition status</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt>Hand tracking</dt><dd className="font-semibold">{recognition.modelState}</dd></div>
              <div className="flex justify-between gap-3"><dt>Detected sign</dt><dd className="font-semibold">{detectedName}</dd></div>
              <div className="flex justify-between gap-3"><dt>Hold progress</dt><dd className="font-semibold">{Math.round(recognition.progress * 100)}%</dd></div>
              <div className="flex justify-between gap-3">
                <dt>Confidence</dt>
                <dd className="font-semibold">{typeof confidence === "number" ? confidence.toFixed(2) : "Not shown"}</dd>
              </div>
            </dl>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist">
              <div className="h-full bg-brand" style={{ width: `${Math.round(recognition.progress * 100)}%` }} />
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {recognition.cameraState === "on" ? "Processing camera frames on this device." : "Start the camera to begin live recognition."}
            </p>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-navy">Recognised text</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-mint">{sourceLabel}</p>
            <p className="mt-2 min-h-16 text-3xl font-bold tracking-tight text-navy">{output || "—"}</p>
            {statusNote && <p className="mt-2 text-sm text-slate-600">{statusNote}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => output && speakMessage(output, lang)} disabled={!output || !speechSupported()}>
                Speak
              </Button>
              <Button variant="secondary" onClick={copyText} disabled={!output}>Copy</Button>
              <Button variant="ghost" onClick={() => { setOutput(""); setSource(""); setStatusNote(""); setCopied(false); setConfidence(null); setEmergency(false); }}>Clear</Button>
              <Button onClick={() => setConfirming(true)} disabled={!output}>Confirm message</Button>
            </div>
            {copied && <p className="mt-2 text-sm text-mint">Copied.</p>}
            {!speechSupported() && <p className="mt-2 text-sm text-slate-600">Speech is not supported in this browser.</p>}
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-navy">Demonstration mode</h2>
          <Notice tone="demo">These samples are labelled demonstration text. They are not camera results and they are not model predictions.</Notice>
          <div className="mt-3 flex flex-wrap gap-2">
            {SAMPLES.map((id) => (
              <Button key={id} variant="secondary" onClick={() => useSample(id)}>
                Sample: {gestureCopy(lang, id).name}
              </Button>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-navy">Manual input</h2>
          <form className="mt-3 space-y-3" onSubmit={useManual}>
            <Field label="Type a message">
              <Input value={manual} onChange={(event) => setManual(event.target.value)} placeholder="Type if you cannot use the camera" />
            </Field>
            <Button type="submit">Use typed message</Button>
          </form>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-bold text-navy">Clinic signs that work from the camera</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {SIGN_IDS.map((id) => {
            const sign = gestureCopy(lang, id);
            return (
              <div key={id} className="flex gap-3 rounded-xl bg-paper p-3">
                <span dangerouslySetInnerHTML={{ __html: signDiagram(id) }} />
                <div>
                  <p className="font-semibold text-navy">{sign.name}</p>
                  <p className="text-sm text-slate-600">{sign.how}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {confirming && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-navy/40 p-4">
          <Card className="max-w-md">
            <h2 className="text-xl font-bold text-navy">Confirm this message</h2>
            <p className="mt-2 text-slate-600">Save this message to the demonstration conversation history?</p>
            <p className="mt-3 text-lg font-semibold text-navy">{output}</p>
            <p className="mt-1 text-sm text-slate-500">{sourceLabel}</p>
            <div className="mt-4 flex gap-2">
              <Button onClick={confirmSend}>Confirm and save</Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>Go back</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
