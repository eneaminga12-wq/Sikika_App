import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SIGN_IDS, gestureCopy } from "../i18n.js";
import { speakMessage, speechSupported } from "../speech.js";
import { useRecognition } from "../hooks/useRecognition.js";
import { useSession } from "../context/SessionContext.jsx";
import { Button, Card, Field, Input, Notice, PageHeader } from "../components/ui.jsx";
import { signDiagram } from "../diagrams.js";
import { apiMode, translateLandmarks } from "../api/client.js";

const SAMPLES = ["help", "pain", "water"];

const COPY = {
  en: {
    eyebrow: "Healthcare communication",
    title: "Healthcare translator",
    lead: "Hold one sign, review the message, then confirm it.",
    camera: "Camera",
    cameraOff: "Camera is off",
    start: "Start camera",
    stop: "Stop camera",
    consent: "I allow the camera. Video stays on this device and is not stored.",
    cameraLive: "Camera on",
    cameraIdle: "Camera off",
    handYes: "Hand detected",
    handNo: "No hand detected",
    noHand: "Place one hand in the frame and hold the sign steady.",
    holdHint: "Hold one hand in front of the camera for about one second.",
    recognition: "Recognition",
    tracking: "Hand tracking",
    currentSign: "Current sign",
    hold: "Hold",
    confidence: "Confidence",
    modeLive: "On-device recognition",
    modeService: "Recognition service connected",
    processing: "Reading the camera",
    ready: "Ready",
    success: "Sign accepted",
    message: "Message",
    waiting: "Your message will appear here.",
    review: "I have reviewed this message",
    speak: "Speak",
    copy: "Copy",
    clear: "Clear",
    confirm: "Confirm message",
    copied: "Copied.",
    samples: "Sample messages",
    sampleNote: "Labelled samples. Not camera results.",
    typed: "Type a message",
    typedPlaceholder: "Type a message if the camera is not available",
    useTyped: "Use typed message",
    signs: "Healthcare signs",
    signsLead: "Hold each sign steady, facing the camera.",
    emergency: "Emergency",
    emergencyNote: "Urgent message ready for review. SIKIKA does not place a call.",
    confirmTitle: "Confirm this message",
    confirmBody: "Send this reviewed message to a healthcare professional?",
    confirmSave: "Confirm and send",
    back: "Go back",
    none: "None",
    online: "Online",
    offline: "Offline",
  },
  sw: {
    eyebrow: "Mawasiliano ya afya",
    title: "Mtafsiri wa huduma za afya",
    lead: "Shikilia ishara moja, kagua ujumbe, kisha uthibitishe.",
    camera: "Kamera",
    cameraOff: "Kamera imezimwa",
    start: "Washa kamera",
    stop: "Zima kamera",
    consent: "Ninaruhusu kamera. Video inabaki kwenye kifaa hiki na haihifadhiwi.",
    cameraLive: "Kamera imewashwa",
    cameraIdle: "Kamera imezimwa",
    handYes: "Mkono umeonekana",
    handNo: "Hakuna mkono",
    noHand: "Weka mkono mmoja kwenye fremu na ushikilie ishara.",
    holdHint: "Shikilia mkono mmoja mbele ya kamera kwa takriban sekunde moja.",
    recognition: "Utambuzi",
    tracking: "Ufuatiliaji wa mkono",
    currentSign: "Ishara ya sasa",
    hold: "Kushikilia",
    confidence: "Uhakika",
    modeLive: "Utambuzi kwenye kifaa",
    modeService: "Huduma ya utambuzi imeunganishwa",
    processing: "Inasoma kamera",
    ready: "Tayari",
    success: "Ishara imekubaliwa",
    message: "Ujumbe",
    waiting: "Ujumbe wako utaonekana hapa.",
    review: "Nimekagua ujumbe huu",
    speak: "Sema",
    copy: "Nakili",
    clear: "Futa",
    confirm: "Thibitisha ujumbe",
    copied: "Imenakiliwa.",
    samples: "Ujumbe wa mfano",
    sampleNote: "Mifano imeandikwa. Si matokeo ya kamera.",
    typed: "Andika ujumbe",
    typedPlaceholder: "Andika ujumbe ikiwa kamera haipatikani",
    useTyped: "Tumia ujumbe ulioandikwa",
    signs: "Ishara za huduma za afya",
    signsLead: "Shikilia kila ishara, ukielekea kamera.",
    emergency: "Dharura",
    emergencyNote: "Ujumbe wa dharura uko tayari kukaguliwa. SIKIKA haitoi simu.",
    confirmTitle: "Thibitisha ujumbe huu",
    confirmBody: "Tuma ujumbe huu uliokaguliwa kwa mtaalamu wa afya?",
    confirmSave: "Thibitisha na tuma",
    back: "Rudi",
    none: "Hakuna",
    online: "Mtandaoni",
    offline: "Nje ya mtandao",
  },
};

const TRACKING_LABEL = {
  en: { loading: "Preparing", ready: "Ready", error: "Unavailable" },
  sw: { loading: "Inaandaa", ready: "Tayari", error: "Haipatikani" },
};

const PERMISSION_LABEL = {
  en: { idle: "Not requested", granted: "Allowed", denied: "Denied", missing: "No camera found", error: "Could not open" },
  sw: { idle: "Haijaombwa", granted: "Imeruhusiwa", denied: "Imekataliwa", missing: "Hakuna kamera", error: "Haikuweza kufunguka" },
};

export default function Translator() {
  const { settings, updateSettings, addConversation } = useSession();
  const navigate = useNavigate();
  const lang = settings.lang === "sw" ? "sw" : "en";
  const copy = COPY[lang];
  const [output, setOutput] = useState("");
  const [source, setSource] = useState("");
  const [manual, setManual] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const [statusNote, setStatusNote] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [emergency, setEmergency] = useState(false);
  const [acceptedSign, setAcceptedSign] = useState("");
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  const recognition = useRecognition({
    onAccepted: async (gestureId) => {
      const message = gestureCopy(lang, gestureId).message;
      setOutput(message);
      setSource(gestureId === "emergency" ? "emergency" : "camera");
      setAcceptedSign(gestureId);
      setConfidence(null);
      setReviewed(false);
      setEmergency(gestureId === "emergency");
      setStatusNote(gestureId === "emergency" ? copy.emergencyNote : copy.success);
      speakMessage(message, lang);
      if (apiMode() !== "remote") return;
      try {
        const result = await translateLandmarks({
          landmarks: recognition.lastHandsRef.current,
          gesture: gestureId,
          language: lang,
          shareLandmarks: Boolean(settings.shareLandmarks),
        });
        if (result?.status === "success" && typeof result.confidence === "number") {
          setConfidence(result.confidence);
          if (result.recognized_text) {
            setOutput(result.recognized_text);
            setReviewed(false);
          }
        }
      } catch {
        setStatusNote(lang === "sw" ? "Ishara imekubaliwa. Alama ya uhakika haikurudishwa." : "The camera sign was accepted. A confidence score was not returned.");
      }
    },
  });

  const detectedName = recognition.detected ? gestureCopy(lang, recognition.detected).name : copy.none;
  const cameraOn = recognition.cameraState === "on";
  const handVisible = cameraOn && recognition.handCount > 0;

  const sourceLabel = useMemo(() => {
    if (source === "camera") return lang === "sw" ? "Ishara ya kamera" : "Live camera sign";
    if (source === "emergency") return lang === "sw" ? "Ujumbe wa dharura" : "Emergency message";
    if (source === "manual") return lang === "sw" ? "Ujumbe ulioandikwa" : "Typed message";
    if (source === "demonstration") return lang === "sw" ? "Ujumbe wa mfano, si kamera" : "Sample message, not from the camera";
    return lang === "sw" ? "Inasubiri ujumbe" : "Waiting for a message";
  }, [source, lang]);

  const recognitionState = recognition.error || recognition.modelState === "error"
    ? (lang === "sw" ? "Hitilafu" : "Error")
    : output && (source === "camera" || source === "emergency")
      ? copy.success
      : cameraOn
        ? copy.processing
        : copy.ready;

  function resetMessage() {
    setOutput("");
    setSource("");
    setStatusNote("");
    setCopied(false);
    setConfidence(null);
    setEmergency(false);
    setReviewed(false);
    setAcceptedSign("");
  }

  async function copyText() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
  }

  function useSample(id) {
    const message = gestureCopy(lang, id).message;
    setOutput(message);
    setSource("demonstration");
    setAcceptedSign("");
    setConfidence(null);
    setEmergency(false);
    setReviewed(false);
    setStatusNote(copy.sampleNote);
  }

  function useManual(event) {
    event.preventDefault();
    const text = manual.trim();
    if (!text) return;
    setOutput(text);
    setSource("manual");
    setAcceptedSign("");
    setConfidence(null);
    setEmergency(false);
    setReviewed(false);
    setStatusNote(lang === "sw" ? "Ujumbe ulioandikwa uko tayari kukaguliwa." : "Typed message ready for review.");
  }

  function useEmergency() {
    const message = gestureCopy(lang, "emergency").message;
    setOutput(message);
    setSource("emergency");
    setAcceptedSign("emergency");
    setConfidence(null);
    setEmergency(true);
    setReviewed(false);
    setStatusNote(copy.emergencyNote);
  }

  async function startWithConsent() {
    if (!settings.cameraConsent) return;
    await recognition.startCamera();
  }

  async function confirmSend() {
    if (!output || !reviewed) return;
    const conversation = await addConversation({ text: output, source, urgent: source === "emergency" });
    setConfirming(false);
    navigate(`/patient/conversations/${conversation.id}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} body={copy.lead} />
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${online ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}>
            {online ? copy.online : copy.offline}
          </span>
          <label className="sr-only" htmlFor="translator-language">Language</label>
          <select
            id="translator-language"
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-navy"
            value={lang}
            onChange={(event) => updateSettings({ lang: event.target.value })}
          >
            <option value="en">English</option>
            <option value="sw">Kiswahili</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-navy">{copy.camera}</h2>
            <p className="text-sm text-slate-600">
              {cameraOn ? copy.cameraLive : copy.cameraIdle}
              {" · "}
              {(PERMISSION_LABEL[lang][recognition.permission] || recognition.permission)}
            </p>
          </div>
          <p className="mt-1 text-sm text-slate-600">{copy.holdHint}</p>
          <div className="relative mt-3 aspect-video overflow-hidden rounded-2xl bg-[#123056]">
            <video ref={recognition.videoRef} className="h-full w-full object-contain" playsInline muted autoPlay />
            <canvas ref={recognition.canvasRef} className="absolute inset-0 h-full w-full object-contain" />
            {cameraOn && (
              <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-1 text-[11px] font-bold text-red-600">LIVE</span>
            )}
            {cameraOn && (
              <span className={`absolute right-3 top-3 rounded-full px-2 py-1 text-[11px] font-bold ${handVisible ? "bg-emerald-500 text-white" : "bg-white text-navy"}`}>
                {handVisible ? copy.handYes : copy.handNo}
              </span>
            )}
            {!cameraOn && (
              <div className="absolute inset-0 grid place-items-center text-sm text-white">{copy.cameraOff}</div>
            )}
            {cameraOn && !handVisible && (
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/95 px-3 py-2 text-sm font-medium text-navy">
                {copy.noHand}
              </div>
            )}
          </div>

          <label className="mt-3 flex items-start gap-2 text-sm text-navy">
            <input
              type="checkbox"
              className="mt-1"
              checked={Boolean(settings.cameraConsent)}
              onChange={(event) => updateSettings({ cameraConsent: event.target.checked })}
            />
            <span>{copy.consent}</span>
          </label>

          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={startWithConsent} disabled={cameraOn || !settings.cameraConsent || recognition.modelState !== "ready"}>
              {copy.start}
            </Button>
            <Button variant="secondary" onClick={recognition.stopCamera} disabled={!cameraOn}>
              {copy.stop}
            </Button>
            <Button variant="danger" onClick={useEmergency}>
              {copy.emergency}
            </Button>
          </div>
          {recognition.error && <div className="mt-3"><Notice tone="warn">{recognition.error}</Notice></div>}
          {apiMode() === "remote" && (
            <label className="mt-3 flex items-start gap-2 text-sm text-navy">
              <input
                type="checkbox"
                className="mt-1"
                checked={Boolean(settings.shareLandmarks)}
                onChange={(event) => updateSettings({ shareLandmarks: event.target.checked })}
              />
              <span>{lang === "sw" ? "Naruhusu kutuma nafasi za mkono kwa huduma ya utambuzi." : "I allow hand positions to be sent to the recognition service."}</span>
            </label>
          )}
          {emergency && (
            <div className="mt-3">
              <Notice tone="warn">{copy.emergencyNote}</Notice>
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-navy">{copy.recognition}</h2>
              <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-brand">{recognitionState}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{apiMode() === "remote" ? copy.modeService : copy.modeLive}</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt>{copy.tracking}</dt><dd className="font-semibold">{TRACKING_LABEL[lang][recognition.modelState] || recognition.modelState}</dd></div>
              <div className="flex justify-between gap-3"><dt>{copy.currentSign}</dt><dd className="font-semibold">{detectedName}</dd></div>
              <div className="flex justify-between gap-3"><dt>{copy.hold}</dt><dd className="font-semibold">{Math.round(recognition.progress * 100)}%</dd></div>
              {typeof confidence === "number" && (
                <div className="flex justify-between gap-3">
                  <dt>{copy.confidence}</dt>
                  <dd className="font-semibold">{confidence.toFixed(2)}</dd>
                </div>
              )}
            </dl>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist">
              <div className="h-full bg-brand" style={{ width: `${Math.round(recognition.progress * 100)}%` }} />
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-navy">{copy.message}</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-mint">{sourceLabel}</p>
            <label className="mt-2 block">
              <span className="sr-only">{copy.message}</span>
              <textarea
                value={output}
                onChange={(event) => {
                  setOutput(event.target.value);
                  setReviewed(false);
                  setCopied(false);
                }}
                placeholder={copy.waiting}
                className="min-h-24 w-full rounded-2xl border border-slate-200 px-3 py-3 text-xl font-semibold text-navy outline-none focus:border-brand"
              />
            </label>
            {acceptedSign && source === "camera" && (
              <p className="mt-1 text-sm text-slate-500">{gestureCopy(lang, acceptedSign).name}</p>
            )}
            {statusNote && <p className="mt-2 text-sm text-slate-600">{statusNote}</p>}
            <label className="mt-3 flex items-center gap-2 text-sm font-medium text-navy">
              <input type="checkbox" checked={reviewed} disabled={!output.trim()} onChange={(event) => setReviewed(event.target.checked)} />
              {copy.review}
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => output && speakMessage(output, lang)} disabled={!output || !speechSupported()}>
                {copy.speak}
              </Button>
              <Button variant="secondary" onClick={copyText} disabled={!output}>{copy.copy}</Button>
              <Button variant="ghost" onClick={resetMessage}>{copy.clear}</Button>
              <Button onClick={() => setConfirming(true)} disabled={!output.trim() || !reviewed}>{copy.confirm}</Button>
            </div>
            {copied && <p className="mt-2 text-sm text-mint">{copy.copied}</p>}
            {!speechSupported() && <p className="mt-2 text-sm text-slate-600">{lang === "sw" ? "Sauti haipatikani kwenye kivinjari hiki." : "Speech is not available in this browser."}</p>}
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-navy">{copy.samples}</h2>
          <p className="mt-2 text-sm text-slate-600">{copy.sampleNote}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SAMPLES.map((id) => (
              <Button key={id} variant="secondary" onClick={() => useSample(id)}>
                {gestureCopy(lang, id).name}
              </Button>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-navy">{copy.typed}</h2>
          <form className="mt-3 space-y-3" onSubmit={useManual}>
            <Field label={copy.message}>
              <Input value={manual} onChange={(event) => setManual(event.target.value)} placeholder={copy.typedPlaceholder} />
            </Field>
            <Button type="submit">{copy.useTyped}</Button>
          </form>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-bold text-navy">{copy.signs}</h2>
        <p className="mt-1 text-sm text-slate-600">{copy.signsLead}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {SIGN_IDS.map((id) => {
            const sign = gestureCopy(lang, id);
            return (
              <div key={id} className="flex gap-3 rounded-2xl bg-[#f7fafc] p-3">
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
            <h2 className="text-xl font-bold text-navy">{copy.confirmTitle}</h2>
            <p className="mt-2 text-slate-600">{copy.confirmBody}</p>
            <p className="mt-3 text-lg font-semibold text-navy">{output}</p>
            <p className="mt-1 text-sm text-slate-500">{sourceLabel}</p>
            <div className="mt-4 flex gap-2">
              <Button onClick={confirmSend} disabled={!reviewed}>{copy.confirmSave}</Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>{copy.back}</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
