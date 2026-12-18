export function pickVoice(lang) {
  if (typeof speechSynthesis === "undefined") return null;
  const voices = speechSynthesis.getVoices() || [];
  const wanted = lang === "sw" ? ["sw-TZ", "sw-KE", "sw"] : ["en-TZ", "en-GB", "en-US", "en"];
  for (const code of wanted) {
    const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(code.toLowerCase()));
    if (match) return match;
  }
  return voices[0] || null;
}

export function speakMessage(text, lang) {
  if (!text || typeof speechSynthesis === "undefined") {
    return { spoken: false, reason: "unsupported" };
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === "sw" ? "sw-TZ" : "en-US";
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.95;
  utterance.pitch = 1;
  speechSynthesis.speak(utterance);
  return { spoken: true, lang: utterance.lang, voice: voice ? voice.name : null };
}

export function speechSupported() {
  return typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
}
