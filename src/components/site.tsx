import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Accessibility, Contrast, HeartHandshake, LayoutGrid, Menu, MessageCircle, Search, ShieldCheck,
  Smartphone, Type, Pause, Play, Square, RotateCcw, Video, Volume2, Wallet, X, type LucideIcon,
} from "lucide-react";
import { speak, usePrefs, useT, type Lang } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LANGUAGES } from "@/lib/translations";
import { useVoice } from "@/lib/voice";

export const ICONS: Record<string, LucideIcon> & { [k: string]: LucideIcon } = {
  Smartphone, MessageCircle, Search, Video, Wallet, ShieldCheck, LayoutGrid,
};

export const toneClass = {
  teal: "bg-teal-soft text-teal",
  orange: "bg-orange-soft text-accent",
  navy: "bg-secondary text-primary",
} as const;

export function Logo() {
  const t = useT();
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={t("Senior Connect home")}>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-primary-foreground shadow-soft">
        <HeartHandshake className="h-6 w-6" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold">{t("SENIOR CONNECT")}</span>
        <span className="hidden text-xs text-muted-foreground sm:block">{t("Digital confidence for every generation")}</span>
      </span>
    </Link>
  );
}

const NAV = [
  { to: "/", k: "home" },
  { to: "/practice", k: "Step-by-step" },
  { to: "/learn", k: "learn" },
  { to: "/safety", k: "safety" },
  { to: "/dashboard", k: "dashboard" },
  { to: "/about", k: "about" },
  { to: "/contact", k: "contact" },
] as const;

export function SiteHeader() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const { lang, setLang } = usePrefs();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t("Main")}>
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 text-base font-bold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-primary !text-primary-foreground hover:bg-primary" }}
            >
              {t(n.k)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSelect lang={lang} setLang={setLang} />
          <button
            className="grid h-12 w-12 place-items-center rounded-full border-2 border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("Open menu")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-card px-5 py-4 lg:hidden page-enter" aria-label={t("Mobile")}>
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-lg font-bold hover:bg-secondary"
            >
              {t(n.k)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function LangSelect({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT();
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-1">
      <select aria-label={t("Language")} value={lang} onChange={(event) => setLang(event.target.value as Lang)} className="min-h-12 max-w-40 rounded-xl bg-card px-2 text-base font-bold text-foreground">
        {LANGUAGES.map(({ value, label }) => <option key={value} value={value} lang={value}>{label}</option>)}
      </select>
    </div>
  );
}

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="mt-24 bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-bold">{t("SENIOR CONNECT")}</p>
          <p className="mt-3 max-w-md opacity-80">{t("A digital literacy portal helping elders use smartphones, messaging, payments and the internet — safely and independently.")}</p>
          <p className="mt-6 rounded-2xl bg-primary-foreground/10 p-4 text-base">{t("Need help with a scam? Call the national cybercrime helpline")} <strong>1930</strong>.
          </p>
        </div>
        <div>
          <p className="font-bold">{t("Explore")}</p>
          <ul className="mt-3 space-y-2 opacity-85">
            <li><Link to="/learn" className="hover:underline">{t("All lessons")}</Link></li>
            <li><Link to="/safety" className="hover:underline">{t("Safety centre")}</Link></li>
            <li><Link to="/dashboard" className="hover:underline">{t("My progress")}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">{t("Project")}</p>
          <ul className="mt-3 space-y-2 opacity-85">
            <li><Link to="/about" className="hover:underline">{t("About")}</Link></li>
            <li><Link to="/contact" className="hover:underline">{t("Contact & feedback")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-sm opacity-70">{t("© 2026 Senior Connect · A college project for digital inclusion · Your progress is saved only on this device.")}</div>
    </footer>
  );
}

export function SpeakButton({ text, className }: { text: string; className?: string }) {
  const { lang } = usePrefs();
  const t = useT();
  const v = useVoice(lang);
  useEffect(() => { v.stop(); }, [text, v.stop]);
  const parts = text.split(/(?<=[.!?।])\s+/).filter(Boolean);
  if (v.availability === "unsupported" || v.availability === "no-voice") {
    return <p role="status" className={cn("rounded-2xl bg-secondary px-4 py-2 font-bold text-muted-foreground", className)}>{t(v.availability === "unsupported" ? "Read-aloud isn't supported in this browser." : "No voice for this language on this device.")}</p>;
  }
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)} role="group" aria-label={t("Read aloud")}>
      <Button variant="soft" onClick={() => v.play(parts)} disabled={v.availability !== "ready" || !parts.length || v.status !== "idle"}><Play />{t("Play")}</Button>
      {v.status === "paused" ? <Button variant="soft" onClick={v.resume}><Play />{t("Resume")}</Button> : <Button variant="soft" onClick={v.pause} disabled={v.status !== "speaking"}><Pause />{t("Pause")}</Button>}
      <Button variant="soft" onClick={v.stop} disabled={v.status === "idle"}><Square />{t("Stop")}</Button>
      <Button variant="soft" onClick={() => v.play(parts)} disabled={v.availability !== "ready" || !parts.length}><RotateCcw />{t("Replay")}</Button>
      {v.error && <p role="status" className="w-full text-muted-foreground">{t("Voice playback failed. Please try Play again.")}</p>}
    </div>
  );
}

export function AccessibilityFab() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const { largeText, toggleLargeText, highContrast, toggleHighContrast, lang } = usePrefs();
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-3xl border border-border bg-card p-5 shadow-lift page-enter">
          <p className="font-display text-lg font-bold">{t("Accessibility")}</p>
          <Toggle icon={Type} label="Larger text" on={largeText} onClick={toggleLargeText} />
          <Toggle icon={Contrast} label="High contrast" on={highContrast} onClick={toggleHighContrast} />
          <button
            onClick={() => speak(document.querySelector("main")?.innerText.slice(0, 1200) ?? "", lang)}
            className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-secondary px-4 py-3 text-left font-bold hover:bg-teal-soft"
          >
            <Volume2 className="h-5 w-5" />{t("Read this page aloud")}</button>
          <button
            onClick={() => window.speechSynthesis?.cancel()}
            className="mt-2 w-full rounded-2xl px-4 py-2 text-sm font-bold text-muted-foreground hover:bg-secondary"
          >{t("Stop reading")}</button>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-16 w-16 place-items-center rounded-full bg-teal text-teal-foreground shadow-lift transition hover:scale-105"
        aria-label={t("Accessibility options")}
        aria-expanded={open}
      >
        <span className="absolute inset-0 rounded-full bg-teal pulse-ring" aria-hidden />
        <Accessibility className="relative h-8 w-8" />
      </button>
    </div>
  );
}

function Toggle({ icon: Icon, label, on, onClick }: { icon: LucideIcon; label: string; on: boolean; onClick: () => void }) {
  const t = useT();
  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className="mt-3 flex w-full items-center justify-between rounded-2xl bg-secondary px-4 py-3 font-bold"
    >
      <span className="flex items-center gap-3"><Icon className="h-5 w-5" /> {t(label)}</span>
      <span className={cn("relative h-7 w-12 rounded-full transition", on ? "bg-teal" : "bg-border")}>
        <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-card transition-all", on ? "left-6" : "left-1")} />
      </span>
    </button>
  );
}

export function Loader() {
  const t = useT();
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background animate-out fade-out duration-500 fill-mode-forwards [animation-delay:800ms]">
      <div className="text-center">
        <div className="relative mx-auto grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 rounded-full bg-teal/30 pulse-ring" />
          <span className="grid h-20 w-20 place-items-center rounded-3xl bg-navy text-primary-foreground shadow-lift">
            <HeartHandshake className="h-10 w-10" />
          </span>
        </div>
        <p className="mt-6 font-display text-2xl font-bold">{t("SENIOR CONNECT")}</p>
        <p className="text-muted-foreground">{t("Getting things ready for you…")}</p>
      </div>
    </div>
  );
}

export function PageHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const t = useT();
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1>
      {sub && <p className="mt-4 text-xl text-muted-foreground">{sub}</p>}
    </div>
  );
}
