import { loadStore, saveStore, uid } from "../data/store.js";

const API_BASE = import.meta.env.VITE_API_BASE || "";

async function request(path, options = {}) {
  if (!API_BASE) return null;
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`API ${path} failed`);
  }
  return response.json();
}

function publicAccount(account) {
  return {
    id: account.id,
    role: account.role,
    name: account.name,
    email: account.email,
    title: account.title,
  };
}

export async function loginRequest({ email, password }) {
  try {
    const remote = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (remote) return remote;
  } catch {
    // The browser demo continues with local accounts when the API is absent.
  }
  const store = loadStore();
  const account = store.accounts.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
  );
  if (!account) {
    const error = new Error("Email or password is not recognised in this demo.");
    error.code = "invalid_login";
    throw error;
  }
  return { status: "success", user: publicAccount(account), mode: "local-demo" };
}

export async function registerRequest(payload) {
  const store = loadStore();
  const email = payload.email.trim().toLowerCase();
  if (store.accounts.some((item) => item.email.toLowerCase() === email)) {
    const error = new Error("That email is already used in this browser demo.");
    error.code = "duplicate";
    throw error;
  }
  const account = {
    id: uid(payload.role),
    role: payload.role,
    name: payload.name.trim(),
    email,
    password: payload.password,
    title: payload.role === "clinician" ? "Healthcare professional" : "Patient",
  };
  store.accounts.push(account);
  store.profiles[account.id] = {
    name: account.name,
    email: account.email,
    preferredLanguage: payload.preferredLanguage || "en",
    communicationNotes: "",
    largeText: false,
  };
  saveStore(store);
  return { status: "success", user: publicAccount(account), mode: "local-demo" };
}

export async function listConversations() {
  try {
    const remote = await request("/api/conversations");
    if (remote) return remote;
  } catch {
    // Local demonstration history is the offline fallback.
  }
  return { status: "success", conversations: loadStore().conversations, mode: "local-demo" };
}

export async function createConversation(conversation) {
  try {
    const remote = await request("/api/conversations", {
      method: "POST",
      body: JSON.stringify(conversation),
    });
    if (remote) return remote;
  } catch {
    // Keep the new conversation in this browser when the API is absent.
  }
  const store = loadStore();
  store.conversations = [conversation, ...store.conversations];
  saveStore(store);
  return { status: "success", conversation, mode: "local-demo" };
}

export async function updateConversation(conversation) {
  const store = loadStore();
  store.conversations = store.conversations.map((item) => (item.id === conversation.id ? conversation : item));
  saveStore(store);
  return { status: "success", conversation, mode: "local-demo" };
}

export async function getProfile(userId) {
  try {
    const remote = await request("/api/patient/profile");
    if (remote) return remote;
  } catch {
    // Profile edits stay in this browser for the demo.
  }
  const store = loadStore();
  return { status: "success", profile: store.profiles[userId] || null, mode: "local-demo" };
}

export async function saveProfile(userId, profile) {
  const store = loadStore();
  store.profiles[userId] = profile;
  saveStore(store);
  return { status: "success", profile, mode: "local-demo" };
}

export async function translateLandmarks(payload) {
  if (!API_BASE) {
    return {
      status: "unavailable",
      recognized_text: null,
      confidence: null,
      reason: "No FastAPI recognition service is connected. Live signs are read in the browser.",
    };
  }
  return request("/api/translate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function apiMode() {
  return API_BASE ? "remote" : "local-demo";
}
