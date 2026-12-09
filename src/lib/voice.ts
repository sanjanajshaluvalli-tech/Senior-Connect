import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "./translations";

export const VOICE_CODES: Record<Lang, string> = { en: "en-IN", kn: "kn-IN", hi: "hi-IN", ml: "ml-IN" };
export const SLOW_RATE = 0.8;

interface VoiceLike { lang: string; name: string }

/** Pick a voice that really speaks the chosen language. Never falls back to another language. */
export function pickVoice<V extends VoiceLike>(voices: readonly V[], lang: Lang): V | null {
  const code = VOICE_CODES[lang].toLowerCase();
  const base = code.slice(0, 2);
  const norm = (v: V) => v.lang.replace("_", "-").toLowerCase();
  return voices.find(v => norm(v) === code) ?? voices.find(v => norm(v).split("-")[0] === base) ?? null;
}

export type VoiceStatus = "idle" | "speaking" | "paused";
export type VoiceAvailability = "checking" | "ready" | "no-voice" | "unsupported";

function getSynth() {
  return typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
}

/** Voice list loads asynchronously in most browsers. */
export function useVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[] | null>(null);
  useEffect(() => {
    const synth = getSynth();
    if (!synth) { setVoices([]); return; }
    const load = () => { setVoices(synth.getVoices()); };
    load();
    synth.addEventListener?.("voiceschanged", load);
    // Some devices populate the list late without firing voiceschanged.
    const timer = setInterval(load, 1000);
    return () => { synth.removeEventListener?.("voiceschanged", load); clearInterval(timer); };
  }, []);
  return voices;
}

export function availabilityFor(voices: SpeechSynthesisVoice[] | null, lang: Lang): VoiceAvailability {
  if (typeof window !== "undefined" && !getSynth()) return "unsupported";
  if (voices === null) return "checking";
  if (!getSynth()) return "unsupported";
  return pickVoice(voices, lang) ? "ready" : "no-voice";
}

/** Speaks a list of parts in order, reporting which part is being read. */
export function useVoice(lang: Lang) {
  const voices = useVoices();
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => { setSupported(Boolean(getSynth())); }, []);
  const availability: VoiceAvailability = supported === null || voices === null ? "checking" : !supported ? "unsupported" : pickVoice(voices, lang) ? "ready" : "no-voice";
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(-1);
  const run = useRef(0);
  const last = useRef<string[]>([]);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const owner = useRef(false);

  const stop = useCallback(() => {
    run.current++;
    if (owner.current) getSynth()?.cancel();
    owner.current = false;
    utterance.current = null;
    setStatus("idle");
    setIndex(-1);
  }, []);

  // Language change: stop the old voice at once.
  useEffect(() => {
    const interrupted = () => { run.current++; owner.current = false; utterance.current = null; setStatus("idle"); setIndex(-1); };
    window.addEventListener("senior-connect-speech", interrupted);
    return () => { window.removeEventListener("senior-connect-speech", interrupted); stop(); };
  }, [lang, stop]);

  const play = useCallback((parts: string[]): boolean => {
    const synth = getSynth();
    const voice = voices ? pickVoice(voices, lang) : null;
    if (!synth || !voice || !parts.length) return false;
    window.dispatchEvent(new Event("senior-connect-speech"));
    synth.cancel();
    synth.resume();
    owner.current = true;
    setError(false);
    const id = ++run.current;
    last.current = parts;
    const speakAt = (i: number) => {
      if (id !== run.current) return;
      const part = parts[i];
      if (part === undefined) { owner.current = false; utterance.current = null; setStatus("idle"); setIndex(-1); return; }
      const u = new SpeechSynthesisUtterance(part);
      // Keep a strong reference: several browsers otherwise drop long utterances.
      utterance.current = u;
      u.voice = voice;
      u.lang = VOICE_CODES[lang];
      u.rate = SLOW_RATE;
      u.onstart = () => { if (id === run.current) setIndex(i); };
      u.onend = () => speakAt(i + 1);
      u.onerror = () => { if (id === run.current) { owner.current = false; setStatus("idle"); setIndex(-1); setError(true); } };
      try { synth.speak(u); } catch { owner.current = false; setStatus("idle"); setIndex(-1); setError(true); }
    };
    setStatus("speaking");
    speakAt(0);
    return true;
  }, [voices, lang]);

  const pause = useCallback(() => { if (owner.current) { getSynth()?.pause(); setStatus("paused"); } }, []);
  const resume = useCallback(() => { if (owner.current) { getSynth()?.resume(); setStatus("speaking"); } }, []);
  const replay = useCallback(() => play(last.current), [play]);

  return { availability, status, index, error, play, pause, resume, stop, replay };
}
