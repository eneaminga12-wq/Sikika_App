export const SIGN_IDS = [
  "help",
  "pain",
  "water",
  "medicine",
  "doctor",
  "wait",
  "yes",
  "no",
  "thanks",
  "okay",
  "emergency",
];

const SIGN_COPY = {
  sw: {
    help: {
      name: "Msaada",
      how: "Fungua kiganja. Nyoosha vidole vinne na kidole gumba. Kiganja kielekee kamera.",
      message: "Nahitaji msaada.",
    },
    pain: {
      name: "Maumivu",
      how: "Fumba ngumi. Elekeza upande wa vidole vilivyokunjwa kwenye kamera.",
      message: "Nina maumivu.",
    },
    water: {
      name: "Maji",
      how: "Nyoosha vidole vitatu: shahada, kati, na pete. Kidole cha mwisho kibaki kimekunjwa.",
      message: "Nahitaji maji.",
    },
    medicine: {
      name: "Dawa",
      how: "Gusa ncha ya kidole gumba na shahada, kama kushika kidonge. Vidole vingine vikae vimekunjwa.",
      message: "Nahitaji dawa.",
    },
    doctor: {
      name: "Daktari",
      how: "Nyoosha shahada na kidole cha kati pamoja, vikiwa vimeambatana. Vidole vingine vikae vimekunjwa.",
      message: "Nahitaji daktari.",
    },
    wait: {
      name: "Subiri",
      how: "Nyoosha shahada na kidole cha kati, vitenganishwe kidogo. Hii ni ishara ya kusubiri, si ishara ya dharura.",
      message: "Tafadhali subiri.",
    },
    yes: {
      name: "Ndiyo",
      how: "Fumba ngumi, kisha nyoosha kidole gumba juu.",
      message: "Ndiyo.",
    },
    no: {
      name: "Hapana",
      how: "Fumba ngumi, kisha elekeza kidole gumba chini.",
      message: "Hapana.",
    },
    thanks: {
      name: "Asante",
      how: "Nyoosha vidole vinne pamoja. Ficha kidole gumba kando ya kiganja.",
      message: "Asante.",
    },
    okay: {
      name: "Sawa",
      how: "Tengeneza duara kwa kidole gumba na shahada. Nyoosha vidole vitatu vilivyobaki.",
      message: "Sawa, nimeelewa.",
    },
    emergency: {
      name: "Dharura",
      how: "Inua viganja viwili wazi juu, kama kuomba msaada wa haraka. Hii inaonyesha tahadhari tu — haitoi simu.",
      message: "Dharura. Mgonjwa anahitaji msaada wa haraka.",
    },
  },
  en: {
    help: {
      name: "Help",
      how: "Open your palm. Stretch out four fingers and the thumb. Face the palm toward the camera.",
      message: "I need help.",
    },
    pain: {
      name: "Pain",
      how: "Make a closed fist. Face the curled fingers toward the camera.",
      message: "I am in pain.",
    },
    water: {
      name: "Water",
      how: "Hold up three fingers: index, middle, and ring. Keep the little finger curled.",
      message: "I need water.",
    },
    medicine: {
      name: "Medicine",
      how: "Touch the tips of the thumb and index finger, as if holding a tablet. Keep the other fingers curled.",
      message: "I need medicine.",
    },
    doctor: {
      name: "Doctor",
      how: "Hold the index and middle fingers up together, side by side. Keep the other fingers curled.",
      message: "I need a doctor.",
    },
    wait: {
      name: "Wait",
      how: "Hold the index and middle fingers up with a small gap between them. This means please wait.",
      message: "Please wait.",
    },
    yes: {
      name: "Yes",
      how: "Make a fist, then point the thumb up.",
      message: "Yes.",
    },
    no: {
      name: "No",
      how: "Make a fist, then point the thumb down.",
      message: "No.",
    },
    thanks: {
      name: "Thank you",
      how: "Hold four fingers up together. Tuck the thumb beside the palm.",
      message: "Thank you.",
    },
    okay: {
      name: "Okay",
      how: "Make a circle with the thumb and index finger. Keep the other three fingers up.",
      message: "Okay, I understand.",
    },
    emergency: {
      name: "Emergency",
      how: "Raise both open palms, as a calm request for urgent help. This shows an alert only — it does not place a call.",
      message: "Emergency. The patient needs help now.",
    },
  },
};

export const STRINGS = {
  sw: {
    appName: "SIKIKA",
    tagline: "Kila ishara ina sauti.",
    subtitle: "Msaidizi wa mawasiliano ya afya — onyesho la pitch",
    demoBadge: "Onyesho tu · si kwa matumizi ya kliniki",
    honest:
      "Onyesho hili linatambua ishara 11 za mkono za kliniki. Si tafsiri kamili ya Lugha ya Alama ya Tanzania wala Kenyan Sign Language. Haitumiki hospitalini kama kifaa cha matibabu.",
    kenyaNote:
      "Nchini Kenya, assistALL ya Signs Media Kenya huunganisha mgonjwa kiziwi na mkalimani wa KSL kwa video. SIKIKA ni mfano tofauti: kamera inatambua umbo la mkono kwenye kifaa, bila kutuma picha.",
    privacy: "Kamera inachakatwa kwenye kifaa hiki. Hakuna picha zinazotumwa kwenye seva.",
    language: "Lugha",
    kiswahili: "Kiswahili",
    english: "English",
    cameraTitle: "Kamera ya mgonjwa",
    cameraHint: "Weka mkono mmoja mbele ya kamera. Kwa dharura, inua viganja viwili. Shikilia ishara kwa takriban sekunde moja.",
    startCamera: "Washa kamera",
    stopCamera: "Zima kamera",
    cameraOff: "Kamera imezimwa",
    cameraDenied: "Ruhusa ya kamera imekataliwa. Ruhusu kamera kwenye kivinjari, kisha jaribu tena.",
    cameraMissing: "Hakuna kamera iliyopatikana kwenye kifaa hiki. Tambuzi haiwezi kufanya kazi bila kamera hai.",
    cameraError: "Kamera haikuweza kufunguliwa.",
    loadingModel: "Inapakia utambuzi wa mkono kwenye kifaa…",
    modelReady: "Utambuzi uko tayari",
    modelError: "Utambuzi wa mkono haukuweza kupakiwa.",
    waitingHand: "Inasubiri mkono…",
    holdToSend: "Shikilia ishara ili kutuma",
    detected: "Ishara inayoonekana",
    none: "Hakuna",
    conversation: "Mazungumzo",
    emptyChat: "Ishara itakapotambuliwa, ujumbe utaonekana hapa.",
    patient: "Mgonjwa",
    doctor: "Daktari",
    doctorReply: "Jibu la daktari",
    doctorPlaceholder: "Andika jibu…",
    send: "Tuma",
    speakAgain: "Sema tena",
    lastSpoken: "Ujumbe wa mwisho uliosemwa",
    signsTitle: "Ishara 11 zinazofanya kazi",
    howTo: "Jinsi ya kufanya",
    holdHint: "Shikilia takriban sekunde 1",
    emergencyAlertTitle: "Tahadhari ya dharura",
    emergencyAlertBody:
      "Viganja viwili vimetambuliwa. Hii ni onyesho tu. Programu haitoi simu wala kuwasiliana na mtu yeyote.",
    dismissAlert: "Funga tahadhari",
    scriptTitle: "Hati fupi ya onyesho",
    scriptSteps: [
      "Washa kamera. Eleza kuwa picha hazitumwi kwenye seva.",
      "Onyesha kiganja wazi (msaada) na shikilia. Ujumbe unasemwa.",
      "Daktari aandike jibu, kisha atume.",
      "Fumba ngumi (maumivu), kisha onyesha vidole vitatu (maji).",
      "Badilisha lugha kuwa English, kisha rudia ishara moja.",
      "Inua viganja viwili wazi (dharura). Tahadhari inaonekana; hakuna simu.",
    ],
    limitsTitle: "Mipaka ya onyesho",
    limits: [
      "Ishara 11 za onyesho, si msamiati kamili wa hospitali.",
      "Si Lugha ya Alama ya Tanzania, wala Kenyan Sign Language.",
      "Sauti ya Kiswahili inategemea sauti zilizopo kwenye kifaa.",
      "Si kwa matumizi ya kliniki.",
    ],
    voiceNote: "Sauti inatumia Web Speech API ya kivinjari.",
    footer: "Kila mtu ana haki ya kusikika.",
  },
  en: {
    appName: "SIKIKA",
    tagline: "Every sign has a voice.",
    subtitle: "Healthcare communication assistant — pitch demo",
    demoBadge: "Demo only · not for clinical use",
    honest:
      "This prototype recognizes 11 clinic hand shapes. It is not full Tanzanian Sign Language or Kenyan Sign Language translation. It is not a clinical device.",
    kenyaNote:
      "In Kenya, Signs Media Kenya’s assistALL connects a deaf patient with a live KSL interpreter by video. SIKIKA is a different prototype: the camera reads a hand shape on the device and does not send frames away.",
    privacy: "The camera is processed on this device. No frames are sent to a server.",
    language: "Language",
    kiswahili: "Kiswahili",
    english: "English",
    cameraTitle: "Patient camera",
    cameraHint: "Hold one hand in front of the camera. For emergency, raise both open palms. Keep the sign steady for about one second.",
    startCamera: "Start camera",
    stopCamera: "Stop camera",
    cameraOff: "Camera is off",
    cameraDenied: "Camera permission was denied. Allow the camera in the browser, then try again.",
    cameraMissing: "No camera was found on this device. Live recognition needs a real camera.",
    cameraError: "The camera could not be opened.",
    loadingModel: "Loading on-device hand tracking…",
    modelReady: "Recognizer ready",
    modelError: "Hand tracking could not be loaded.",
    waitingHand: "Waiting for a hand…",
    holdToSend: "Hold the sign to send",
    detected: "Visible sign",
    none: "None",
    conversation: "Conversation",
    emptyChat: "When a sign is recognized, the message will appear here.",
    patient: "Patient",
    doctor: "Doctor",
    doctorReply: "Doctor reply",
    doctorPlaceholder: "Type a reply…",
    send: "Send",
    speakAgain: "Speak again",
    lastSpoken: "Last spoken message",
    signsTitle: "11 working signs",
    howTo: "How to make it",
    holdHint: "Hold for about 1 second",
    emergencyAlertTitle: "Emergency alert",
    emergencyAlertBody:
      "Both open palms were recognized. This is a demo alert only. The app does not place a call or contact anyone.",
    dismissAlert: "Close alert",
    scriptTitle: "Short demo script",
    scriptSteps: [
      "Start the camera. Say that frames stay on the device.",
      "Show an open palm (help) and hold it. The message is spoken.",
      "The doctor types a reply and sends it.",
      "Make a closed fist (pain), then hold up three fingers (water).",
      "Switch the language to Kiswahili, then repeat one sign.",
      "Raise both open palms (emergency). An alert appears; no call is placed.",
    ],
    limitsTitle: "Prototype limits",
    limits: [
      "Eleven demo signs, not a full hospital vocabulary.",
      "Not Tanzanian Sign Language, and not Kenyan Sign Language.",
      "Kiswahili speech depends on voices installed on the device.",
      "Not for clinical use.",
    ],
    voiceNote: "Speech uses the browser Web Speech API.",
    footer: "Everyone deserves to be heard.",
  },
};

export function t(lang, key) {
  const table = STRINGS[lang] || STRINGS.sw;
  return table[key];
}

export function gestureCopy(lang, gestureId) {
  const table = SIGN_COPY[lang] || SIGN_COPY.sw;
  return table[gestureId] || { name: (STRINGS[lang] || STRINGS.sw).none, how: "", message: "" };
}
