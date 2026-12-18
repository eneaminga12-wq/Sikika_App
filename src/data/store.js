const STORE_KEY = "sikika.demo.store.v1";
const SESSION_KEY = "sikika.demo.session.v1";
const REMOVED_DEMO_EMAILS = new Set(["patient@sikika.demo", "clinician@sikika.demo"]);
const REMOVED_DEMO_IDS = new Set(["patient-amina", "clinician-neema", "demo-conv-1", "demo-conv-2"]);

function defaultStore() {
  return {
    accounts: [],
    conversations: [],
    profiles: {},
    settings: {
      lang: "en",
      fontSize: "default",
      highContrast: false,
      notifications: true,
      cameraConsent: false,
    },
  };
}

function cleanStore(store) {
  const accounts = (store.accounts || []).filter(
    (account) => !REMOVED_DEMO_EMAILS.has(String(account.email || "").toLowerCase()) && !REMOVED_DEMO_IDS.has(account.id),
  );
  const ids = new Set(accounts.map((account) => account.id));
  const profiles = {};
  for (const [id, profile] of Object.entries(store.profiles || {})) {
    if (ids.has(id)) profiles[id] = profile;
  }
  const conversations = (store.conversations || []).filter(
    (item) => !REMOVED_DEMO_IDS.has(item.id) && ids.has(item.patientId),
  );
  return {
    ...defaultStore(),
    ...store,
    accounts,
    profiles,
    conversations,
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
    const cleaned = cleanStore({ ...defaultStore(), ...JSON.parse(raw) });
    localStorage.setItem(STORE_KEY, JSON.stringify(cleaned));
    return cleaned;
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
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!session) return null;
    if (REMOVED_DEMO_IDS.has(session.id) || REMOVED_DEMO_EMAILS.has(String(session.email || "").toLowerCase())) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return session;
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
