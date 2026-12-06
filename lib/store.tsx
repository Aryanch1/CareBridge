import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { firebaseConfigured } from './config';
import { seedMembers, seedNotes, seedTasks } from './data';
import { auth, db, createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut as firebaseSignOut, updateProfile, type User } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from './firebase';
import { signInWithGoogle } from './google';
import { todayProgress } from './logic';
import type { CareNote, CareTask, FamilyMember, HistoryEntry } from './types';

const TASKS_KEY = 'carebridge:tasks:v1';
const NOTES_KEY = 'carebridge:notes:v1';
const HISTORY_KEY = 'carebridge:history:v1';
const SEEDED_KEY = 'carebridge:seeded:v1';
const HISTORY_LIMIT = 40;
export interface AuthUser { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export interface AppState {
  tasks: CareTask[]; notes: CareNote[]; members: FamilyMember[];
  progress: { done: number; total: number; pct: number }; history: HistoryEntry[]; showDemoData: boolean;
  user: AuthUser | null; authReady: boolean; guest: boolean;
  signIn: () => Promise<void>; signInWithEmail: (e: string, p: string) => Promise<void>;
  signUpWithEmail: (n: string, e: string, p: string) => Promise<void>;
  updateDisplayName: (n: string) => Promise<void>; setAvatarData: (d: string) => Promise<void>;
  sendPasswordReset: () => Promise<void>; resetPasswordForEmail: (e: string) => Promise<void>;
  signOut: () => Promise<void>; continueAsGuest: () => void;
  toggleTask: (id: string) => void;
  addTask: (title: string, detail: string, time: string, owner: string) => CareTask;
  addNote: (author: string, text: string) => CareNote;
  recordHistory: (title: string, refId: string | null) => void; clearHistory: () => void; clearDemoData: () => void;
}
const AppContext = createContext<AppState | null>(null);
function loadJson<T>(raw: string | null): T | null { if (!raw) return null; try { return JSON.parse(raw) as T; } catch { return null; } }
function uid(prefix: string): string { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
async function upsertProfile(u: User): Promise<void> {
  if (!firebaseConfigured) return;
  try { const ref = doc(db, 'users', u.uid); const snap = await getDoc(ref); const base = { displayName: u.displayName ?? '', email: u.email ?? '', photoURL: u.photoURL ?? '', lastLoginAt: serverTimestamp() }; if (!snap.exists()) await setDoc(ref, { ...base, createdAt: serverTimestamp() }); else await setDoc(ref, base, { merge: true }); } catch { /* best effort */ }
}
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<CareTask[]>([]);
  const [notes, setNotes] = useState<CareNote[]>([]);
  const [members] = useState<FamilyMember[]>(() => seedMembers());
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [guest, setGuest] = useState(false);
  const loadedRef = useRef(false); const histLoadedRef = useRef(false);
  useEffect(() => { void (async () => {
    const [tRaw, nRaw, hRaw, seeded] = await Promise.all([AsyncStorage.getItem(TASKS_KEY), AsyncStorage.getItem(NOTES_KEY), AsyncStorage.getItem(HISTORY_KEY), AsyncStorage.getItem(SEEDED_KEY)]);
    const t = loadJson<CareTask[]>(tRaw); const n = loadJson<CareNote[]>(nRaw);
    if (t && t.length > 0) setTasks(t); else if (!seeded) { setTasks(seedTasks()); await AsyncStorage.setItem(SEEDED_KEY, '1'); }
    if (n && n.length > 0) setNotes(n); else if (!seeded) setNotes(seedNotes());
    loadedRef.current = true; setHistory(loadJson<HistoryEntry[]>(hRaw) ?? []); histLoadedRef.current = true;
  })(); }, []);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks)).catch(() => undefined); }, [tasks]);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes)).catch(() => undefined); }, [notes]);
  useEffect(() => { if (!histLoadedRef.current) return; AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history)).catch(() => undefined); }, [history]);
  useEffect(() => {
    let alive = true; void auth.authStateReady().then(() => { if (alive) setAuthReady(true); });
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) { setUser(null); return; }
      setUser({ uid: u.uid, name: u.displayName, email: u.email, photo: u.photoURL, provider: u.providerData[0]?.providerId ?? null }); void upsertProfile(u);
      if (!firebaseConfigured) return;
      void (async () => { try { const snap = await getDoc(doc(db, 'users', u.uid)); if (snap.exists()) { const d = snap.data(); setUser((prev) => (prev && prev.uid === u.uid ? { ...prev, name: (d.displayName as string) || prev.name, photo: (d.photoData as string) || prev.photo } : prev)); } } catch { /* keep */ } })();
    });
    return () => { alive = false; unsub(); };
  }, []);
  const progress = useMemo(() => todayProgress(tasks), [tasks]);
  const showDemoData = useMemo(() => tasks.some((t) => t.isDemo) || notes.some((n) => n.isDemo), [tasks, notes]);
  const signIn = useCallback(async () => { await signInWithGoogle(); }, []);
  const signInWithEmail = useCallback(async (e: string, p: string) => { await signInWithEmailAndPassword(auth, e.trim(), p); }, []);
  const signUpWithEmail = useCallback(async (n: string, e: string, p: string) => { const cred = await createUserWithEmailAndPassword(auth, e.trim(), p); const clean = n.trim(); if (clean) { await updateProfile(cred.user, { displayName: clean }); setUser({ uid: cred.user.uid, name: clean, email: cred.user.email, photo: null, provider: 'password' }); } }, []);
  const updateDisplayName = useCallback(async (n: string) => { const cu = auth.currentUser; if (!cu) return; const clean = n.trim(); await updateProfile(cu, { displayName: clean }); if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { displayName: clean }, { merge: true }); setUser((prev) => (prev ? { ...prev, name: clean } : prev)); }, []);
  const setAvatarData = useCallback(async (d: string) => { const cu = auth.currentUser; if (!cu) return; if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { photoData: d }, { merge: true }); setUser((prev) => (prev ? { ...prev, photo: d } : prev)); }, []);
  const sendPasswordReset = useCallback(async () => { const cu = auth.currentUser; if (!cu?.email) return; await sendPasswordResetEmail(auth, cu.email); }, []);
  const resetPasswordForEmail = useCallback(async (e: string) => { await sendPasswordResetEmail(auth, e.trim()); }, []);
  const signOut = useCallback(async () => { await firebaseSignOut(auth); setGuest(false); }, []);
  const continueAsGuest = useCallback(() => { setGuest(true); }, []);
  const recordHistory = useCallback((title: string, refId: string | null) => { setHistory((prev) => [{ id: uid('h'), at: Date.now(), title, refId }, ...prev].slice(0, HISTORY_LIMIT)); }, []);
  const clearHistory = useCallback(() => setHistory([]), []);
  const toggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    const t = tasks.find((x) => x.id === id);
    if (t) recordHistory(`${t.done ? 'Reopened' : 'Completed'} task: ${t.title}`, id);
  }, [recordHistory, tasks]);
  const addTask: AppState['addTask'] = useCallback((title, detail, time, owner) => {
    const task: CareTask = { id: uid('task'), title: title.trim() || 'New care task', detail: detail.trim(), time: time.trim() || '09:00', owner: owner.trim() || 'Family', done: false, isDemo: false };
    setTasks((prev) => [...prev, task]); recordHistory(`Added task: ${task.title}`, task.id); return task;
  }, [recordHistory]);
  const addNote: AppState['addNote'] = useCallback((author, text) => {
    const note: CareNote = { id: uid('note'), author: author.trim() || 'Family', text: text.trim(), atLabel: 'Just now', isDemo: false };
    setNotes((prev) => [...prev, note]); recordHistory(`Added a care note`, note.id); return note;
  }, [recordHistory]);
  const clearDemoData = useCallback(() => { setTasks((prev) => prev.filter((t) => !t.isDemo)); setNotes((prev) => prev.filter((n) => !n.isDemo)); }, []);
  const value: AppState = { tasks, notes, members, progress, history, showDemoData, user, authReady, guest, signIn, signInWithEmail, signUpWithEmail, updateDisplayName, setAvatarData, sendPasswordReset, resetPasswordForEmail, signOut, continueAsGuest, toggleTask, addTask, addNote, recordHistory, clearHistory, clearDemoData };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp(): AppState { const ctx = useContext(AppContext); if (!ctx) throw new Error('useApp must be used inside AppProvider'); return ctx; }
