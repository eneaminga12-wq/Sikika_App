const STORE_KEY = "sikika.demo.store.v1";
const SESSION_KEY = "sikika.demo.session.v1";

export const DEMO_ACCOUNTS = [
  {
    id: "patient-amina",
    role: "patient",
    name: "Amina Juma",
    email: "patient@sikika.demo",
    password: "demo",
    title: "Patient",
  },
  {
    id: "clinician-neema",
    role: "clinician",
    name: "Dr. Neema Okello",
    email: "clinician@sikika.demo",
    password: "demo",
    title: "Healthcare professional",
  },
];

const seedConversations = [
  {
    id: "demo-conv-1",
    demo: true,
    patientId: "patient-amina",
    patientName: "Amina Juma",
    clinicianName: "Dr. Neema Okello",
    createdAt: "2026-12-16T09:20:00.000Z",
    status: "replied",
    source: "demonstration",
    messages: [
      {
        id: "demo-msg-1",
        role: "patient",
        text: "Nina maumivu.",
        textEn: "I am in pain.",
        source: "demonstration",
        createdAt: "2026-12-16T09:20:00.000Z",
      },
      {
        id: "demo-msg-2",
        role: "clinician",
        text: "Please sit down. I will check where it hurts.",
        source: "demonstration",
        createdAt: "2026-12-16T09:22:00.000Z",
      },
    ],
  },
  {
    id: "demo-conv-2",
    demo: true,
    patientId: "patient-amina",
    patientName: "Amina Juma",
    clinicianName: "Dr. Neema Okello",
    createdAt: "2026-12-17T14:05:00.000Z",
    status: "awaiting",
    source: "demonstration",
    messages: [
      {
        id: "demo-msg-3",
        role: "patient",
        text: "Nahitaji dawa.",
        textEn: "I need medicine.",
        source: "demonstration",
        createdAt: "2026-12-17T14:05:00.000Z",
      },
    ],
  },
];

function defaultStore() {
  return {
    accounts: DEMO_ACCOUNTS.map((account) => ({ ...account })),
    conversations: seedConversations.map((item) => ({
      ...item,
      messages: item.messages.map((message) => ({ ...message })),
    })),
    profiles: {
      "patient-amina": {
        name: "Amina Juma",
        email: "patient@sikika.demo",
        preferredLanguage: "en",
        communicationNotes: "Prefers written replies as well as speech.",
        largeText: false,
      },
      "clinician-neema": {
        name: "Dr. Neema Okello",
        email: "clinician@sikika.demo",
        preferredLanguage: "en",
        communicationNotes: "Demo clinician profile for the competition presentation.",
        largeText: false,
      },
    },
    settings: {
      lang: "en",
      fontSize: "default",
      highContrast: false,
      notifications: true,
    },
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const fresh = defaultStore();
      localStorage.setItem(STORE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return { ...defaultStore(), ...JSON.parse(raw) };
  } catch {
    return defaultStore();
  }
}

export function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
  return store;
}

export function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function saveSession(session) {
  if (!session) localStorage.removeItem(SESSION_KEY);
  else localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}
