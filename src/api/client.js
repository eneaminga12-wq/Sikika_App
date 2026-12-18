import { loadSession, loadStore, saveStore, uid } from "../data/store.js";

const API_BASE = import.meta.env.VITE_API_BASE || "";

async function request(path, options = {}) {
  if (!API_BASE) return null;
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...authHeaders(), ...(options.headers || {}) },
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

function currentUser() {
  return loadSession();
}

function authHeaders() {
  const user = currentUser();
  if (!user?.id) return {};
  return { "X-Sikika-User": user.id, "X-Sikika-Role": user.role };
}

function conversationsFor(user, conversations) {
  if (!user) return [];
  if (user.role === "clinician") return conversations;
  return conversations.filter((item) => item.patientId === user.id);
}

function forbidden(message) {
  const error = new Error(message);
  error.code = "forbidden";
  return error;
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
  const identifier = email.trim().toLowerCase();
  const account = store.accounts.find(
    (item) => (item.email.toLowerCase() === identifier || String(item.phone || "").trim() === email.trim()) && item.password === password,
  );
  if (!account) {
    const error = new Error("Email or password is not recognised.");
    error.code = "invalid_login";
    throw error;
  }
  return { status: "success", user: publicAccount(account), mode: "local-demo" };
}

export async function registerRequest(payload) {
  const store = loadStore();
  const email = payload.email.trim().toLowerCase();
  const phone = String(payload.phone || "").trim();
  if (store.accounts.some((item) => item.email.toLowerCase() === email)) {
    const error = new Error("That email is already used.");
    error.code = "duplicate";
    throw error;
  }
  if (phone && store.accounts.some((item) => String(item.phone || "").trim() === phone)) {
    const error = new Error("That phone number is already used.");
    error.code = "duplicate";
    throw error;
  }
  const account = {
    id: uid(payload.role),
    role: payload.role,
    name: payload.name.trim(),
    email,
    phone,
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
  const user = currentUser();
  if (!user) return { status: "success", conversations: [], mode: "local-demo" };
  try {
    const remote = await request("/api/conversations");
    if (remote) {
      return { ...remote, conversations: conversationsFor(user, remote.conversations || []) };
    }
  } catch {
    // Local demonstration history is the offline fallback.
  }
  return { status: "success", conversations: conversationsFor(user, loadStore().conversations), mode: "local-demo" };
}

export async function createConversation(conversation) {
  const user = currentUser();
  if (!user || user.role !== "patient") throw forbidden("Only a signed-in patient can save a message.");
  const owned = {
    ...conversation,
    patientId: user.id,
    patientName: user.name,
  };
  try {
    const remote = await request("/api/conversations", {
      method: "POST",
      body: JSON.stringify(owned),
    });
    if (remote) return remote;
  } catch {
    // Keep the new conversation in this browser when the API is absent.
  }
  const store = loadStore();
  store.conversations = [owned, ...store.conversations];
  saveStore(store);
  return { status: "success", conversation: owned, mode: "local-demo" };
}

export async function updateConversation(conversation) {
  const user = currentUser();
  if (!user || user.role !== "clinician") throw forbidden("Only a signed-in healthcare professional can update a conversation.");
  const store = loadStore();
  const existing = store.conversations.find((item) => item.id === conversation.id);
  if (!existing) throw forbidden("That conversation is not available.");
  const next = {
    ...existing,
    status: conversation.status,
    messages: conversation.messages,
  };
  store.conversations = store.conversations.map((item) => (item.id === next.id ? next : item));
  saveStore(store);
  return { status: "success", conversation: next, mode: "local-demo" };
}

export async function getProfile(userId) {
  const user = currentUser();
  if (!user || user.id !== userId) throw forbidden("You can open only your own profile.");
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
  const user = currentUser();
  if (!user || user.id !== userId) throw forbidden("You can save only your own profile.");
  const store = loadStore();
  store.profiles[userId] = profile;
  saveStore(store);
  return { status: "success", profile, mode: "local-demo" };
}

export async function translateLandmarks(payload) {
  const user = currentUser();
  if (!user) {
    return {
      status: "unavailable",
      recognized_text: null,
      confidence: null,
      reason: "Sign in before sending hand positions to a recognition service.",
    };
  }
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
