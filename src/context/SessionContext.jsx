import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  approveClinician,
  createConversation,
  getProfile,
  listConversations,
  listPendingClinicians,
  loginRequest,
  migrateStoredPasswords,
  registerRequest,
  saveProfile,
  updateConversation,
} from "../api/client.js";
import { loadSession, loadStore, saveSession, saveStore, uid } from "../data/store.js";

const SessionContext = createContext(null);

function applySettings(settings) {
  document.documentElement.lang = settings.lang === "sw" ? "sw" : "en";
  document.documentElement.dataset.font = settings.fontSize || "default";
  document.documentElement.classList.toggle("high-contrast", Boolean(settings.highContrast));
}

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => loadSession());
  const [settings, setSettings] = useState(() => loadStore().settings);
  const [conversations, setConversations] = useState([]);
  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(false);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    applySettings(settings);
  }, [settings]);

  useEffect(() => {
    let cancelled = false;
    async function boot() {
      await migrateStoredPasswords();
      if (cancelled) return;
      const result = await listConversations();
      if (cancelled) return;
      setConversations(result.conversations || []);
      if (user) {
        const profileResult = await getProfile(user.id);
        if (!cancelled) setProfile(profileResult.profile);
      }
      setReady(true);
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function login(email, password, remember = true) {
    const result = await loginRequest({ email, password });
    const account = loadStore().accounts.find((item) => item.id === result.user?.id);
    const nextUser = account
      ? {
          id: account.id,
          role: account.role,
          name: account.name,
          email: account.email,
          title: account.title,
          approved: account.role === "clinician" ? account.approved !== false : true,
        }
      : result.user;
    saveSession(remember ? nextUser : null);
    setSignedOut(false);
    setUser(nextUser);
    return nextUser;
  }

  async function register(payload) {
    const result = await registerRequest(payload);
    saveSession(result.user);
    setSignedOut(false);
    setUser(result.user);
    if (payload.preferredLanguage) {
      const store = loadStore();
      store.settings = { ...store.settings, lang: payload.preferredLanguage };
      saveStore(store);
      setSettings(store.settings);
    }
    return result.user;
  }

  function logout() {
    saveSession(null);
    try {
      sessionStorage.removeItem("sikika.demo.token.v1");
    } catch {
      // Sign-out still clears the local session.
    }
    setSignedOut(true);
    setUser(null);
    setProfile(null);
  }

  function updateSettings(next) {
    const store = loadStore();
    store.settings = { ...store.settings, ...next };
    saveStore(store);
    setSettings(store.settings);
  }

  async function persistProfile(next) {
    const result = await saveProfile(user.id, next);
    setProfile(result.profile);
    return result.profile;
  }

  async function addConversation(input) {
    const conversation = {
      id: uid("conv"),
      demo: true,
      patientId: user.role === "patient" ? user.id : input.patientId,
      patientName: user.role === "patient" ? user.name : input.patientName,
      clinicianName: "Healthcare professional",
      createdAt: new Date().toISOString(),
      status: "awaiting",
      source: input.source,
      urgent: input.source === "emergency" || input.urgent === true,
      messages: [
        {
          id: uid("msg"),
          role: "patient",
          text: input.text,
          source: input.source,
          createdAt: new Date().toISOString(),
        },
      ],
    };
    const result = await createConversation(conversation);
    const saved = result.conversation || conversation;
    setConversations((current) => [saved, ...current]);
    return saved;
  }

  async function replyToConversation(id, text) {
    if (user?.role !== "clinician") return null;
    const current = conversations.find((item) => item.id === id);
    if (!current) return null;
    const next = {
      ...current,
      status: "replied",
      messages: [
        ...current.messages,
        {
          id: uid("msg"),
          role: "clinician",
          text,
          source: "typed",
          createdAt: new Date().toISOString(),
        },
      ],
    };
    await updateConversation(next);
    setConversations((items) => items.map((item) => (item.id === id ? next : item)));
    return next;
  }

  async function approvePendingClinician(accountId) {
    await approveClinician(accountId);
    const result = await listConversations();
    setConversations(result.conversations || []);
  }

  async function confirmConversation(id) {
    if (user?.role !== "clinician") return null;
    const current = conversations.find((item) => item.id === id);
    if (!current) return null;
    const next = { ...current, status: "confirmed" };
    await updateConversation(next);
    setConversations((items) => items.map((item) => (item.id === id ? next : item)));
    return next;
  }

  const value = useMemo(
    () => ({
      user,
      settings,
      conversations,
      profile,
      ready,
      signedOut,
      login,
      register,
      logout,
      updateSettings,
      persistProfile,
      addConversation,
      replyToConversation,
      confirmConversation,
      approvePendingClinician,
      listPendingClinicians,
    }),
    [user, settings, conversations, profile, ready, signedOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}
