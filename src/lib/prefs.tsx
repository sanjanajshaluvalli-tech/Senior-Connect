import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { LESSONS } from "./lessons";
import { pickVoice, SLOW_RATE, VOICE_CODES } from "./voice";
import { translate, validLang, type Lang } from "./translations";

export type { Lang } from "./translations";

export interface Progress {
  completed: string[];
  scores: Record<string, number>; // lessonId -> correct answers
  scamScore: number | null;
  guided: string[];
  current: string | null;
}

interface Prefs {
  lang: Lang;
  setLang: (l: Lang) => void;
  largeText: boolean;
  toggleLargeText: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  progress: Progress;
  markComplete: (id: string) => void;
  saveScore: (id: string, score: number) => void;
  saveScamScore: (s: number) => void;
  resetProgress: () => void;
  markGuided: (id: string) => void;
  setCurrent: (id: string) => void;
}

const empty: Progress = { completed: [], scores: {}, scamScore: null, guided: [], current: null };
const Ctx = createContext<Prefs | null>(null);
const KEY = "senior-connect-v1";

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [largeText, setLarge] = useState(false);
  const [highContrast, setHC] = useState(false);
  const [progress, setProgress] = useState<Progress>(empty);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        setLang(validLang(d.lang));
        setLarge(!!d.largeText);
        setHC(!!d.highContrast);
        setProgress({ ...empty, ...d.progress });
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify({ lang, largeText, highContrast, progress })); } catch {}
    document.documentElement.classList.toggle("large-text", largeText);
    document.documentElement.classList.toggle("hc", highContrast);
    document.documentElement.lang = lang;
  }, [lang, largeText, highContrast, progress, loaded]);

  const markComplete = useCallback(
    (id: string) =>
      setProgress((p) => (p.completed.includes(id) ? p : { ...p, completed: [...p.completed, id] })),
    [],
  );
  const saveScore = useCallback(
    (id: string, s: number) =>
      setProgress((p) => ({ ...p, scores: { ...p.scores, [id]: Math.max(s, p.scores[id] ?? 0) } })),
    [],
  );

  return (
    <Ctx.Provider
      value={{
        lang,
        setLang,
        largeText,
        toggleLargeText: () => setLarge((v) => !v),
        highContrast,
        toggleHighContrast: () => setHC((v) => !v),
        progress,
        markComplete,
        saveScore,
        saveScamScore: (s) => setProgress((p) => ({ ...p, scamScore: Math.max(s, p.scamScore ?? 0) })),
        resetProgress: () => setProgress(empty),
        markGuided: (id) => setProgress((p) => (p.guided.includes(id) ? p : { ...p, guided: [...p.guided, id] })),
        setCurrent: (id) => setProgress((p) => (p.current === id ? p : { ...p, current: id })),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePrefs outside provider");
  return c;
}

export interface Badge {
  id: string;
  name: string;
  desc: string;
  earned: boolean;
}

export function getBadges(p: Progress): Badge[] {
  const done = p.completed.length;
  const perfect = Object.values(p.scores).filter((s) => s >= 3).length;
  return [
    { id: "first", name: "First Step", desc: "Complete your first lesson", earned: done >= 1 },
    { id: "three", name: "Curious Learner", desc: "Complete 3 lessons", earned: done >= 3 },
    { id: "all", name: "Digital Champion", desc: "Complete all 7 lessons", earned: done >= LESSONS.length },
    { id: "perfect", name: "Quiz Star", desc: "Score 3/3 on any quiz", earned: perfect >= 1 },
    { id: "safety", name: "Scam Spotter", desc: "Score 5+ in Real or Fake", earned: (p.scamScore ?? 0) >= 5 },
    { id: "safe-pay", name: "Safe Payer", desc: "Finish Digital Payment Safety", earned: p.completed.includes("digital-payments") },
  ];
}

export function speak(text: string, lang: Lang = "en") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const voice = pickVoice(window.speechSynthesis.getVoices(), lang);
  if (!voice) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = VOICE_CODES[lang];
  u.rate = SLOW_RATE;
  window.speechSynthesis.speak(u);
  return true;
}

export const T: Record<string, Record<string, string>> = {
  en: {
    home: "Home", learn: "Learn", safety: "Safety", dashboard: "My Progress", about: "About", contact: "Contact",
    heroTitle: "Technology Made Simple. Confidence Made Strong.",
    heroSub: "Everyone deserves to use technology independently. Learn at your own pace with big buttons, simple words and friendly guidance.",
    start: "Start Learning", explore: "Explore Safety", listen: "Listen",
  },
};

export function useT() {
  const lang = useContext(Ctx)?.lang ?? "en";
  return (k: string, values?: Record<string, string | number>) => translate(T["en"]?.[k] ?? k, lang, values);
}
