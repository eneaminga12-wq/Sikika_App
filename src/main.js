import { FilesetResolver, HandLandmarker, DrawingUtils } from "@mediapipe/tasks-vision";
import { STRINGS, SIGN_IDS, gestureCopy } from "./i18n.js";
import { createHoldRecognizer } from "./recognizer.js";
import { speakMessage, speechSupported } from "./speech.js";
import { signDiagram } from "./diagrams.js";
import { FIXTURES } from "./fixtures.js";

const HOLD_FRAMES = 16;

const state = {
  lang: "sw",
  cameraOn: false,
  modelReady: false,
  modelError: "",
  cameraError: "",
  messages: [],
  lastSpoken: "",
  lastGestureId: null,
  detected: null,
  progress: 0,
  alertOpen: false,
};

const recognizer = createHoldRecognizer({ holdFrames: HOLD_FRAMES, releaseFrames: 6 });

let landmarker = null;
let stream = null;
let rafId = 0;
let lastVideoTime = -1;

const els = {};

function $(id) {
  return document.getElementById(id);
}

function copy() {
  return STRINGS[state.lang];
}

function renderShell() {
  const app = $("app");
  app.innerHTML = `
    <header class="appbar">
      <div class="brand">
        <div class="mark" aria-hidden="true">S</div>
        <div>
          <h1 id="appName"></h1>
          <p class="tagline"><span id="tagline"></span> · <span id="subtitle"></span></p>
        </div>
      </div>
      <div class="top-actions">
        <span class="chip" id="clinicRoom"></span>
        <span class="chip" id="onDevice"></span>
        <span class="badge" id="demoBadge"></span>
        <div class="lang-toggle" role="group" aria-label="Language">
          <button type="button" id="langSw" data-lang="sw">Kiswahili</button>
          <button type="button" id="langEn" data-lang="en">English</button>
        </div>
      </div>
    </header>

    <section class="workspace">
      <article class="panel camera-panel">
        <div class="panel-head">
          <div>
            <h2 id="cameraTitle"></h2>
            <p class="hint" id="cameraHint"></p>
          </div>
        </div>
        <div class="stage-wrap">
          <div class="stage">
            <span class="corner tl" aria-hidden="true"></span>
            <span class="corner tr" aria-hidden="true"></span>
            <span class="corner bl" aria-hidden="true"></span>
            <span class="corner br" aria-hidden="true"></span>
            <span class="live-dot" id="liveDot"></span>
            <video id="video" playsinline muted autoplay></video>
            <canvas id="overlay"></canvas>
            <div class="placeholder" id="placeholder"></div>
          </div>
        </div>
        <div class="camera-tools">
          <span class="status-pill" id="modelStatus"></span>
          <button type="button" class="btn btn-primary" id="cameraBtn"></button>
        </div>
        <div class="detect-box">
          <div class="detect-label" id="detectedLabel"></div>
          <div class="detect-value" id="detectedValue"></div>
          <div class="progress" aria-hidden="true"><span id="progressBar"></span></div>
          <div class="detect-label" id="holdHint"></div>
        </div>
      </article>

      <article class="panel chat">
        <div class="panel-head">
          <h2 id="conversationTitle"></h2>
        </div>
        <div class="spoken-hero waiting" id="spokenHero">
          <div class="kicker" id="spokenNow"></div>
          <div class="line" id="heroLine"></div>
        </div>
        <div class="messages" id="messages"></div>
        <div class="chat-foot">
          <div class="spoken-row">
            <div class="last" id="lastSpoken"></div>
            <button type="button" class="btn btn-secondary" id="speakAgain"></button>
          </div>
          <form class="reply-form" id="replyForm">
            <input id="replyInput" type="text" maxlength="240" autocomplete="off" />
            <button type="submit" class="btn btn-primary" id="sendBtn"></button>
          </form>
        </div>
      </article>

      <aside class="panel guide">
        <div class="panel-head">
          <h2 id="signsTitle"></h2>
        </div>
        <div class="signs" id="signs"></div>
        <details class="about">
          <summary id="aboutTitle"></summary>
          <p id="honest"></p>
          <p id="privacy"></p>
          <p id="kenyaNote"></p>
          <strong id="scriptTitle"></strong>
          <ol id="scriptList"></ol>
          <strong id="limitsTitle"></strong>
          <ul id="limitsList"></ul>
          <p id="voiceNote"></p>
        </details>
      </aside>
    </section>

    <p class="footer" id="footer"></p>

    <div class="alert-overlay" id="alertOverlay" hidden>
      <div class="alert-box" role="alertdialog" aria-modal="true" aria-labelledby="alertTitle">
        <h2 id="alertTitle"></h2>
        <p id="alertBody"></p>
        <button type="button" class="btn btn-primary" id="dismissAlert"></button>
      </div>
    </div>
  `;

  [
    "appName",
    "tagline",
    "subtitle",
    "demoBadge",
    "clinicRoom",
    "onDevice",
    "spokenNow",
    "spokenHero",
    "heroLine",
    "aboutTitle",
    "langSw",
    "langEn",
    "honest",
    "privacy",
    "kenyaNote",
    "liveDot",
    "cameraTitle",
    "cameraHint",
    "video",
    "overlay",
    "placeholder",
    "modelStatus",
    "cameraBtn",
    "detectedLabel",
    "detectedValue",
    "progressBar",
    "holdHint",
    "conversationTitle",
    "messages",
    "lastSpoken",
    "speakAgain",
    "replyForm",
    "replyInput",
    "sendBtn",
    "signsTitle",
    "signs",
    "scriptTitle",
    "scriptList",
    "limitsTitle",
    "limitsList",
    "voiceNote",
    "footer",
    "alertOverlay",
    "alertTitle",
    "alertBody",
    "dismissAlert",
  ].forEach((id) => {
    els[id] = $(id);
  });

  els.langSw.addEventListener("click", () => setLang("sw"));
  els.langEn.addEventListener("click", () => setLang("en"));
  els.cameraBtn.addEventListener("click", () => {
    if (state.cameraOn) stopCamera();
    else startCamera();
  });
  els.replyForm.addEventListener("submit", onDoctorReply);
  els.speakAgain.addEventListener("click", () => {
    if (state.lastSpoken) speakMessage(state.lastSpoken, state.lang);
  });
  els.dismissAlert.addEventListener("click", closeAlert);
}

function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  applyCopy();
  renderMessages();
}

function applyCopy() {
  const c = copy();
  els.appName.textContent = c.appName;
  els.tagline.textContent = c.tagline;
  els.subtitle.textContent = c.subtitle;
  els.demoBadge.textContent = c.demoBadge;
  els.clinicRoom.textContent = c.clinicRoom;
  els.onDevice.textContent = c.onDevice;
  els.spokenNow.textContent = c.spokenNow;
  els.aboutTitle.textContent = c.aboutTitle;
  els.honest.textContent = c.honest;
  els.privacy.textContent = c.privacy;
  els.kenyaNote.textContent = c.kenyaNote;
  els.cameraTitle.textContent = c.cameraTitle;
  els.cameraHint.textContent = c.cameraHint;
  els.conversationTitle.textContent = c.conversation;
  els.speakAgain.textContent = c.speakAgain;
  els.replyInput.placeholder = c.doctorPlaceholder;
  els.replyInput.setAttribute("aria-label", c.doctorReply);
  els.sendBtn.textContent = c.send;
  els.signsTitle.textContent = c.signsTitle;
  els.scriptTitle.textContent = c.scriptTitle;
  els.limitsTitle.textContent = c.limitsTitle;
  els.voiceNote.textContent = c.voiceNote;
  els.footer.textContent = c.footer;
  els.detectedLabel.textContent = c.detected;
  els.holdHint.textContent = c.holdToSend;
  els.alertTitle.textContent = c.emergencyAlertTitle;
  els.alertBody.textContent = c.emergencyAlertBody;
  els.dismissAlert.textContent = c.dismissAlert;
  els.langSw.classList.toggle("active", state.lang === "sw");
  els.langEn.classList.toggle("active", state.lang === "en");
  els.cameraBtn.textContent = state.cameraOn ? c.stopCamera : c.startCamera;
  els.liveDot.textContent = state.cameraOn ? c.cameraLive : c.cameraIdle;
  els.liveDot.classList.toggle("on", state.cameraOn);
  renderPlaceholder();

  els.scriptList.innerHTML = "";
  c.scriptSteps.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    els.scriptList.appendChild(li);
  });
  els.limitsList.innerHTML = "";
  c.limits.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    els.limitsList.appendChild(li);
  });

  renderSigns();
  renderStatus();
  renderDetection();
  renderSpoken();
}

function renderSigns() {
  const c = copy();
  els.signs.innerHTML = SIGN_IDS
    .map((id) => {
      const g = gestureCopy(state.lang, id);
      const klass = id === "emergency" ? "emergency" : id === "pain" ? "pain" : "help";
      const active = state.detected === id ? " active" : "";
      return `
        <article class="sign-card ${klass}${active}" data-sign="${id}">
          ${signDiagram(id)}
          <div>
            <h3>${g.name}</h3>
            ${g.message === g.name || g.message === `${g.name}.` ? "" : `<p class="message">${g.message}</p>`}
            <p class="how">${g.how}</p>
          </div>
        </article>`;
    })
    .join("");
}

function renderStatus() {
  const c = copy();
  els.modelStatus.classList.remove("warn", "bad");
  if (state.modelError) {
    els.modelStatus.textContent = state.modelError;
    els.modelStatus.classList.add("bad");
  } else if (state.cameraError) {
    els.modelStatus.textContent = state.cameraError;
    els.modelStatus.classList.add("bad");
  } else if (!state.modelReady) {
    els.modelStatus.textContent = c.loadingModel;
    els.modelStatus.classList.add("warn");
  } else if (!state.cameraOn) {
    els.modelStatus.textContent = c.modelReady;
  } else if (!state.detected) {
    els.modelStatus.textContent = c.waitingHand;
  } else {
    els.modelStatus.textContent = c.modelReady;
  }
  els.cameraBtn.textContent = state.cameraOn ? c.stopCamera : c.startCamera;
}

function renderDetection() {
  const c = copy();
  const g = state.detected ? gestureCopy(state.lang, state.detected) : null;
  els.detectedValue.textContent = g ? g.name : c.none;
  els.progressBar.style.width = `${Math.round(state.progress * 100)}%`;
  document.querySelectorAll(".sign-card").forEach((card) => {
    card.classList.toggle("active", card.getAttribute("data-sign") === state.detected);
  });
}

function renderSpoken() {
  const c = copy();
  if (state.lastGestureId) {
    state.lastSpoken = gestureCopy(state.lang, state.lastGestureId).message;
  }
  els.lastSpoken.textContent = state.lastSpoken
    ? `${c.lastSpoken}: ${state.lastSpoken}`
    : `${c.lastSpoken}: —`;
  els.speakAgain.disabled = !state.lastSpoken;
  els.heroLine.textContent = state.lastSpoken || c.heroIdle;
  els.spokenHero.classList.toggle("waiting", !state.lastSpoken);
}

function renderPlaceholder() {
  const c = copy();
  if (state.cameraOn) {
    els.placeholder.style.display = "none";
    return;
  }
  els.placeholder.style.display = "grid";
  els.placeholder.innerHTML = `<svg class="placeholder-mark" viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r="40" fill="none" stroke="#e8c47a" stroke-width="1.5"/>
      <path d="M30 58c0-8 4-14 8-14v-16a3 3 0 0 1 6 0v12" fill="#f2c7a4" stroke="#f2c7a4" stroke-width="1"/>
      <rect x="38" y="22" width="6" height="24" rx="3" fill="#f2c7a4"/>
      <rect x="45" y="18" width="6" height="28" rx="3" fill="#f2c7a4"/>
      <rect x="52" y="22" width="6" height="24" rx="3" fill="#f2c7a4"/>
      <rect x="58" y="28" width="5.5" height="18" rx="2.75" fill="#f2c7a4"/>
      <ellipse cx="44" cy="56" rx="16" ry="12" fill="#f2c7a4"/>
      <ellipse cx="30" cy="52" rx="7" ry="4" transform="rotate(-35 30 52)" fill="#f2c7a4"/>
    </svg><p></p>`;
  els.placeholder.querySelector("p").textContent = state.cameraError || c.cameraOff;
}

function renderMessages() {
  const c = copy();
  els.messages.innerHTML = "";
  if (!state.messages.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = c.emptyChat;
    els.messages.appendChild(empty);
    return;
  }
  for (const msg of state.messages) {
    const bubble = document.createElement("div");
    bubble.className = `bubble ${msg.role}${msg.gestureId === "emergency" ? " emergency" : ""}`;
    const who = document.createElement("div");
    who.className = "who";
    who.textContent = msg.role === "doctor" ? c.doctor : c.patient;
    const text = document.createElement("div");
    text.className = "text";
    text.textContent =
      msg.role === "patient" && msg.gestureId
        ? gestureCopy(state.lang, msg.gestureId).message
        : msg.text;
    bubble.append(who, text);
    els.messages.appendChild(bubble);
  }
  els.messages.scrollTop = els.messages.scrollHeight;
}

function addPatientMessage(gestureId) {
  const message = gestureCopy(state.lang, gestureId).message;
  state.messages.push({ role: "patient", gestureId, text: message });
  state.lastSpoken = message;
  state.lastGestureId = gestureId;
  renderMessages();
  renderSpoken();
  speakMessage(message, state.lang);
  if (gestureId === "emergency") openAlert();
}

function onDoctorReply(event) {
  event.preventDefault();
  const text = els.replyInput.value.trim();
  if (!text) return;
  state.messages.push({ role: "doctor", text });
  els.replyInput.value = "";
  renderMessages();
}

function openAlert() {
  state.alertOpen = true;
  els.alertOverlay.hidden = false;
}

function closeAlert() {
  state.alertOpen = false;
  els.alertOverlay.hidden = true;
}

async function loadModel() {
  try {
    const vision = await FilesetResolver.forVisionTasks("/mediapipe/wasm");
    const options = {
      baseOptions: {
        modelAssetPath: "/models/hand_landmarker.task",
        delegate: "GPU",
      },
      runningMode: "VIDEO",
      numHands: 2,
    };
    try {
      landmarker = await HandLandmarker.createFromOptions(vision, options);
    } catch {
      options.baseOptions.delegate = "CPU";
      landmarker = await HandLandmarker.createFromOptions(vision, options);
    }
    state.modelReady = true;
    state.modelError = "";
  } catch (err) {
    state.modelReady = false;
    state.modelError = copy().modelError;
    console.error(err);
  }
  renderStatus();
}

async function startCamera() {
  state.cameraError = "";
  if (!navigator.mediaDevices?.getUserMedia) {
    state.cameraError = copy().cameraMissing;
    renderStatus();
    return;
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false,
    });
    els.video.srcObject = stream;
    await els.video.play();
    state.cameraOn = true;
    els.placeholder.style.display = "none";
    resizeCanvas();
    loop();
  } catch (err) {
    state.cameraOn = false;
    if (err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")) {
      state.cameraError = copy().cameraDenied;
    } else if (err && (err.name === "NotFoundError" || err.name === "OverconstrainedError")) {
      state.cameraError = copy().cameraMissing;
    } else {
      state.cameraError = copy().cameraError;
    }
    renderPlaceholder();
  }
  renderStatus();
  applyCopy();
}

function stopCamera() {
  state.cameraOn = false;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
  els.video.srcObject = null;
  const ctx = els.overlay.getContext("2d");
  ctx.clearRect(0, 0, els.overlay.width, els.overlay.height);
  recognizer.reset();
  state.detected = null;
  state.progress = 0;
  applyCopy();
}

function resizeCanvas() {
  const video = els.video;
  els.overlay.width = video.videoWidth || 1280;
  els.overlay.height = video.videoHeight || 720;
}

function drawLandmarks(hands) {
  const canvas = els.overlay;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!hands || !hands.length) return;
  const drawer = new DrawingUtils(ctx);
  for (const landmarks of hands) {
    drawer.drawConnectors(landmarks, HandLandmarker.HAND_CONNECTIONS, {
      color: "#7ddecf",
      lineWidth: 3,
    });
    drawer.drawLandmarks(landmarks, { color: "#f6e4c4", lineWidth: 1, radius: 4 });
  }
}

function handleLandmarks(hands) {
  const result = recognizer.update(hands);
  state.detected = result.gesture;
  state.progress = result.progress;
  renderDetection();
  renderStatus();
  if (result.accepted) addPatientMessage(result.accepted);
}

function loop() {
  if (!state.cameraOn) return;
  rafId = requestAnimationFrame(loop);
  const video = els.video;
  if (!landmarker || video.readyState < 2) return;
  if (video.currentTime === lastVideoTime) return;
  lastVideoTime = video.currentTime;
  if (els.overlay.width !== video.videoWidth) resizeCanvas();
  const detection = landmarker.detectForVideo(video, performance.now());
  const hands = detection.landmarks && detection.landmarks.length ? detection.landmarks : [];
  drawLandmarks(hands);
  handleLandmarks(hands);
}

function feedFixture(name, frames = HOLD_FRAMES + 2) {
  const factory = FIXTURES[name];
  if (!factory) return;
  const sample = factory();
  const hands = Array.isArray(sample[0]) ? sample : [sample];
  for (let i = 0; i < frames; i += 1) {
    handleLandmarks(hands);
  }
}

function releaseFixture(frames = 8) {
  for (let i = 0; i < frames; i += 1) handleLandmarks(null);
}

function installRehearsalHarness() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("rehearsal") !== "1") return;
  window.__SIKIKA__ = {
    feedFixture,
    releaseFixture,
    getState: () => ({ ...state, messages: state.messages.map((m) => ({ ...m })) }),
    speakLast: () => (state.lastSpoken ? speakMessage(state.lastSpoken, state.lang) : null),
    speechSupported,
    setLang,
  };
  const note = document.createElement("p");
  note.className = "hint";
  note.id = "rehearsalNote";
  note.textContent =
    "Rehearsal harness is on (?rehearsal=1). Live camera remains the pitch path. This query is for fixture checks only.";
  document.querySelector(".about").appendChild(note);
}

async function boot() {
  renderShell();
  applyCopy();
  renderMessages();
  installRehearsalHarness();
  if (typeof speechSynthesis !== "undefined") {
    speechSynthesis.getVoices();
    speechSynthesis.addEventListener("voiceschanged", () => speechSynthesis.getVoices());
  }
  await loadModel();
}

boot();
