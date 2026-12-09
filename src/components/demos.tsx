import { useT } from "@/lib/prefs";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft, Battery, Camera, CameraOff, Check, CheckCheck, ChevronRight, Download, Globe, Home, Image, Mic, MicOff,
  MessageCircle, Phone, PhoneOff, QrCode, Search, Send, ShieldAlert, ShieldCheck, Signal, Star, Wallet, Wifi,
} from "lucide-react";
import type { DemoKind } from "@/lib/lessons";
import { cn } from "@/lib/utils";

function PhoneFrame({ children, dark }: { children: ReactNode; dark?: boolean }) {
  const t = useT();
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[2.75rem] bg-primary p-3 shadow-lift">
      <div className={cn("relative flex h-[560px] flex-col overflow-hidden rounded-[2.2rem]", dark ? "bg-primary" : "bg-card")}>
        <div className={cn("flex items-center justify-between px-6 pt-3 pb-1 text-xs font-bold", dark && "text-primary-foreground")}>
          <span>9:41</span>
          <span className="flex gap-1"><Signal className="h-3.5 w-3.5" /><Wifi className="h-3.5 w-3.5" /><Battery className="h-3.5 w-3.5" /></span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Hint({ children }: { children: ReactNode }) {
  const t = useT();
  return <p className="mt-5 rounded-2xl bg-orange-soft p-4 text-center text-lg font-bold">{children}</p>;
}

/* ---------- Smartphone navigation ---------- */
function PhoneDemo() {
  const t = useT();
  const [screen, setScreen] = useState<"lock" | "home" | "gallery" | "call">("lock");
  const apps = [
    { name: "Phone", icon: Phone, go: "call" as const, cls: "bg-success text-success-foreground" },
    { name: "Photos", icon: Image, go: "gallery" as const, cls: "bg-accent text-accent-foreground" },
    { name: "Camera", icon: Camera, go: "gallery" as const, cls: "bg-primary text-primary-foreground" },
    { name: "Chats", icon: MessageCircle, go: "call" as const, cls: "bg-teal text-teal-foreground" },
  ];
  const hint = { lock: "Tap 'Swipe up to unlock' to open your phone.", home: "Tap any app to open it.", gallery: "Great! Now tap the Home button to go back.", call: "Tap the Home button to go back." }[screen];
  return (
    <div>
      <PhoneFrame dark={screen === "lock"}>
        {screen === "lock" && (
          <div className="flex flex-1 flex-col items-center justify-between py-10 text-primary-foreground">
            <div className="text-center"><p className="font-display text-6xl">9:41</p><p>{t("Saturday, 31 October")}</p></div>
            <button onClick={() => setScreen("home")} className="animate-bounce rounded-full bg-primary-foreground/15 px-6 py-3 font-bold">{t("↑ Swipe up to unlock")}</button>
          </div>
        )}
        {screen === "home" && (
          <div className="grid flex-1 grid-cols-2 content-start gap-6 bg-hero p-8 page-enter">
            {apps.map((a) => (
              <button key={a.name} onClick={() => setScreen(a.go)} className="flex flex-col items-center gap-2 font-bold">
                <span className={cn("grid h-20 w-20 place-items-center rounded-3xl shadow-soft transition hover:scale-105", a.cls)}><a.icon className="h-9 w-9" /></span>
                {t(a.name)}
              </button>
            ))}
          </div>
        )}
        {screen === "gallery" && (
          <div className="flex-1 p-4 page-enter">
            <p className="mb-3 font-display text-xl font-bold">{t("Photos")}</p>
            <div className="grid grid-cols-3 gap-2">{Array.from({ length: 9 }).map((_, i) => <div key={i} className={cn("aspect-square rounded-xl", ["bg-teal-soft", "bg-orange-soft", "bg-secondary"][i % 3])} />)}</div>
          </div>
        )}
        {screen === "call" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 page-enter">
            <span className="grid h-24 w-24 place-items-center rounded-full bg-teal-soft font-display text-3xl text-teal">{t("R")}</span>
            <p className="text-xl font-bold">{t("Ravi (Son)")}</p>
            <p className="text-muted-foreground">{t("Practice screen — no real call")}</p>
          </div>
        )}
        {screen !== "lock" && (
          <button onClick={() => setScreen("home")} className="mx-auto mb-3 flex items-center gap-2 rounded-full bg-secondary px-6 py-2 font-bold" aria-label={t("Home button")}>
            <Home className="h-5 w-5" />{t("Home")}</button>
        )}
      </PhoneFrame>
      <Hint>{t(hint)}</Hint>
    </div>
  );
}

/* ---------- WhatsApp ---------- */
function WhatsAppDemo() {
  const t = useT();
  const [msgs, setMsgs] = useState<{ me: boolean; text: string; read?: boolean }[]>([
    { me: false, text: "Hello Amma! How are you today? 😊" },
  ]);
  const [text, setText] = useState("");
  const send = (t: string) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { me: true, text: t }]);
    setText("");
    setTimeout(() => setMsgs((m) => m.map((x) => ({ ...x, read: true }))), 900);
    setTimeout(() => setMsgs((m) => [...m, { me: false, text: "So happy to hear from you! ❤️ You're doing great." }]), 1800);
  };
  return (
    <div>
      <PhoneFrame>
        <div className="flex items-center gap-3 bg-teal px-4 py-3 text-teal-foreground">
          <ArrowLeft className="h-5 w-5" />
          <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-foreground/20 font-bold">{t("P")}</span>
          <div className="flex-1"><p className="font-bold leading-tight">{t("Priya (Daughter)")}</p><p className="text-xs opacity-80">{t("online")}</p></div>
        </div>
        <div className="flex flex-1 flex-col gap-2 overflow-y-auto bg-chat p-3">
          {msgs.map((m, i) => (
            <div key={i} className={cn("max-w-[80%] rounded-2xl px-3 py-2 text-base shadow-sm page-enter", m.me ? "self-end bg-chat-bubble" : "self-start bg-card")}>
              {m.me ? m.text : t(m.text)}
              {m.me && (m.read ? <CheckCheck className="ml-1 inline h-4 w-4 text-teal" /> : <Check className="ml-1 inline h-4 w-4 text-muted-foreground" />)}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 bg-chat px-3 pb-2">
          {["I am fine 🙏", "Call me later", "Love you"].map((q) => (
            <button key={q} onClick={() => send(t(q))} className="rounded-full bg-card px-3 py-1 text-sm font-bold">{t(q)}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2 bg-chat p-3">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t("Message")} aria-label={t("Type a message")} className="h-12 min-w-0 flex-1 rounded-full bg-card px-4 text-base outline-none" />
          <button type="submit" className="grid h-12 w-12 place-items-center rounded-full bg-teal text-teal-foreground" aria-label={t("Send")}><Send className="h-5 w-5" /></button>
        </form>
      </PhoneFrame>
      <Hint>{t("Type a message (or tap a quick reply) and press the green arrow.")}</Hint>
    </div>
  );
}

/* ---------- Search ---------- */
const RESULTS: Record<string, { t: string; u: string; ad?: boolean }[]> = {
  default: [
    { t: "Win a free iPhone now!!! Click here", u: "free-prize-winner.xyz", ad: true },
    { t: "Weather today – India Meteorological Department", u: "mausam.imd.gov.in" },
    { t: "Easy Tomato Rasam Recipe – Step by Step", u: "www.indianhealthyrecipes.com" },
    { t: "Temple timings and darshan information", u: "www.tourism.gov.in" },
  ],
};
function SearchDemo() {
  const t = useT();
  const [q, setQ] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  return (
    <div>
      <PhoneFrame>
        <div className="flex-1 p-4">
          <p className="mt-4 text-center font-display text-4xl font-bold"><span className="text-primary">{t("G")}</span><span className="text-destructive">{t("o")}</span><span className="text-accent">{t("o")}</span><span className="text-primary">{t("g")}</span><span className="text-success">{t("l")}</span><span className="text-destructive">{t("e")}</span></p>
          <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) setShown(q); }} className="mt-5 flex items-center gap-2 rounded-full border-2 border-border px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search…")} aria-label={t("Search")} className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none" />
            <button type="submit" className="font-bold text-teal">{t("Go")}</button>
          </form>
          {!shown && (
            <div className="mt-4 flex flex-wrap gap-2">
              {["weather today", "rasam recipe", "temple timings"].map((s) => (
                <button key={s} onClick={() => { setQ(t(s)); setShown(t(s)); }} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-bold">{t(s)}</button>
              ))}
            </div>
          )}
          {shown && (
            <div className="mt-4 space-y-3 page-enter">
              <p className="text-sm text-muted-foreground">{t('Results for "{query}"', { query: shown })}</p>
              {(RESULTS["default"] ?? []).map((r) => (
                <div key={r.u} className={cn("rounded-xl p-3", r.ad ? "border-2 border-dashed border-destructive/50 bg-destructive/5" : "bg-secondary")}>
                  {r.ad && <p className="text-xs font-bold text-destructive">{t("Ad · Be careful")}</p>}
                  <p className="text-xs text-muted-foreground"><Globe className="mr-1 inline h-3 w-3" />{r.u}</p>
                  <p className="font-bold text-primary">{t(r.t)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </PhoneFrame>
      <Hint>{shown ? t("Notice the 'Ad' — results with prizes and odd links are often traps.") : t("Type something or tap a suggestion to search.")}</Hint>
    </div>
  );
}

/* ---------- Video call ---------- */
function VideoDemo() {
  const t = useT();
  const [state, setState] = useState<"idle" | "ringing" | "live" | "ended">("idle");
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (state === "ringing") { const t = setTimeout(() => setState("live"), 1800); return () => clearTimeout(t); }
    if (state === "live") { const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t); }
    return undefined;
  }, [state]);
  return (
    <div>
      <PhoneFrame dark>
        <div className="relative flex flex-1 flex-col items-center justify-center text-primary-foreground">
          {state === "idle" && (
            <>
              <span className="grid h-28 w-28 place-items-center rounded-full bg-teal font-display text-4xl">{t("A")}</span>
              <p className="mt-4 text-xl font-bold">{t("Arjun (Grandson)")}</p>
              <button onClick={() => { setSec(0); setState("ringing"); }} className="mt-8 flex items-center gap-2 rounded-full bg-success px-6 py-3 font-bold text-success-foreground"><Camera className="h-5 w-5" />{t("Start video call")}</button>
            </>
          )}
          {state === "ringing" && (
            <>
              <span className="relative grid h-28 w-28 place-items-center rounded-full bg-teal font-display text-4xl"><span className="absolute inset-0 rounded-full bg-teal pulse-ring" />{t("A")}</span>
              <p className="mt-4 text-xl font-bold">{t("Ringing…")}</p>
            </>
          )}
          {state === "live" && (
            <>
              <div className="absolute inset-0 bg-navy" />
              <div className="relative text-center">
                <p className="text-7xl">👦🏽</p>
                <p className="mt-2 text-lg font-bold">{t("\"Hi Ajji! I can see you!\"")}</p>
                <p className="text-sm opacity-80">{String(Math.floor(sec / 60)).padStart(2, "0")}:{String(sec % 60).padStart(2, "0")}</p>
              </div>
              <div className={cn("absolute right-4 top-4 grid h-28 w-20 place-items-center rounded-2xl border-2 border-primary-foreground/40 text-3xl", cam ? "bg-teal" : "bg-primary")}>
                {cam ? "👵🏽" : <CameraOff className="h-6 w-6" />}
              </div>
              <div className="absolute bottom-6 flex gap-4">
                <button onClick={() => setMic((v) => !v)} aria-label={t("Toggle microphone")} className={cn("grid h-14 w-14 place-items-center rounded-full", mic ? "bg-primary-foreground/20" : "bg-card text-foreground")}>{mic ? <Mic /> : <MicOff />}</button>
                <button onClick={() => setState("ended")} aria-label={t("End call")} className="grid h-14 w-14 place-items-center rounded-full bg-destructive text-destructive-foreground"><PhoneOff /></button>
                <button onClick={() => setCam((v) => !v)} aria-label={t("Toggle camera")} className={cn("grid h-14 w-14 place-items-center rounded-full", cam ? "bg-primary-foreground/20" : "bg-card text-foreground")}>{cam ? <Camera /> : <CameraOff />}</button>
              </div>
            </>
          )}
          {state === "ended" && (
            <>
              <p className="text-xl font-bold">{t("Call ended · {seconds} s", { seconds: sec })}</p>
              <button onClick={() => setState("idle")} className="mt-6 rounded-full bg-primary-foreground/15 px-6 py-3 font-bold">{t("Call again")}</button>
            </>
          )}
        </div>
      </PhoneFrame>
      <Hint>{state === "live" ? t("Try mute, camera off, then the red button to end.") : t("Press 'Start video call' to practise.")}</Hint>
    </div>
  );
}

/* ---------- Payment ---------- */
function PaymentDemo() {
  const t = useT();
  const [step, setStep] = useState<"scan" | "confirm" | "trap" | "done">("scan");
  const [amt, setAmt] = useState("");
  return (
    <div>
      <PhoneFrame>
        <div className="flex items-center gap-2 bg-primary px-4 py-3 text-primary-foreground"><Wallet className="h-5 w-5" /><p className="font-bold">{t("PracticePay (demo)")}</p></div>
        <div className="flex flex-1 flex-col p-5">
          {step === "scan" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center page-enter">
              <div className="grid h-40 w-40 place-items-center rounded-3xl border-4 border-dashed border-teal"><QrCode className="h-24 w-24 text-primary" /></div>
              <p className="font-bold">{t("Lakshmi Vegetables (fictional shop)")}</p>
              <button onClick={() => setStep("confirm")} className="rounded-full bg-teal px-6 py-3 font-bold text-teal-foreground">{t("Scan QR code")}</button>
              <button onClick={() => setStep("trap")} className="text-sm font-bold text-destructive underline">{t("Message: \"Enter PIN to receive ₹5,000\"")}</button>
            </div>
          )}
          {step === "confirm" && (
            <div className="space-y-4 page-enter">
              <div className="rounded-2xl bg-teal-soft p-4"><p className="text-sm">{t("Paying to")}</p><p className="text-lg font-bold">{t("Lakshmi Vegetables ✔")}</p><p className="text-xs text-muted-foreground">{t("lakshmiveg@demo")}</p></div>
              <label className="block font-bold">{t("Amount (₹)")}<input inputMode="numeric" value={amt} onChange={(e) => setAmt(e.target.value.replace(/\D/g, "").slice(0, 4))} className="mt-1 h-14 w-full rounded-2xl border-2 border-border px-4 text-2xl" placeholder={t("120")} />
              </label>
              <p className="rounded-xl bg-orange-soft p-3 text-sm">{t("🔒 In a real app you'd now type your PIN privately. Here we skip it — never type a real PIN in practice apps.")}</p>
              <button disabled={!amt} onClick={() => setStep("done")} className="h-14 w-full rounded-full bg-primary font-bold text-primary-foreground disabled:opacity-40">{t("Pay ₹{amount}", { amount: amt || 0 })}</button>
            </div>
          )}
          {step === "trap" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center page-enter">
              <ShieldAlert className="h-16 w-16 text-destructive" />
              <p className="font-display text-2xl font-bold">{t("Stop! This is a scam.")}</p>
              <p>{t("You never need a PIN to receive money. A PIN only sends money out.")}</p>
              <button onClick={() => setStep("scan")} className="mt-2 rounded-full bg-secondary px-6 py-3 font-bold">{t("Back")}</button>
            </div>
          )}
          {step === "done" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center page-enter">
              <span className="grid h-24 w-24 place-items-center rounded-full bg-success text-success-foreground"><Check className="h-12 w-12" /></span>
              <p className="font-display text-2xl font-bold">{t("₹{amount} paid", { amount: amt })}</p>
              <p className="text-muted-foreground">{t("to Lakshmi Vegetables (practice only)")}</p>
              <button onClick={() => { setAmt(""); setStep("scan"); }} className="mt-2 rounded-full bg-secondary px-6 py-3 font-bold">{t("Practise again")}</button>
            </div>
          )}
        </div>
      </PhoneFrame>
      <Hint>{t("All names and amounts are fictional. No real money moves.")}</Hint>
    </div>
  );
}

/* ---------- Scam message ---------- */
function ScamDemo() {
  const t = useT();
  const [ans, setAns] = useState<null | "tap" | "ignore">(null);
  return (
    <div>
      <PhoneFrame>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3"><ArrowLeft className="h-5 w-5" /><p className="font-bold">{t("VK-BANKIN")}</p></div>
        <div className="flex-1 bg-secondary p-4">
          <div className="rounded-2xl bg-card p-4 shadow-sm">{t("Dear customer, your account will be BLOCKED today. Update KYC immediately:")}<span className="text-primary underline">{t("sbi-kyc-update.xyz/now")}</span>
          </div>
          {ans === "tap" && <p className="mt-4 rounded-2xl bg-destructive/10 p-4 font-bold page-enter">{t("⚠ That link could steal your details. Real banks never send links like this.")}</p>}
          {ans === "ignore" && <p className="mt-4 rounded-2xl bg-success/10 p-4 font-bold page-enter">{t("✔ Perfect! Delete it, block the sender and tell family.")}</p>}
        </div>
        <div className="grid grid-cols-2 gap-2 p-3">
          <button onClick={() => setAns("tap")} className="h-14 rounded-2xl bg-secondary font-bold">{t("Tap the link")}</button>
          <button onClick={() => setAns("ignore")} className="h-14 rounded-2xl bg-teal font-bold text-teal-foreground">{t("Ignore & block")}</button>
        </div>
      </PhoneFrame>
      <Hint>{t("What would you do with this message?")}</Hint>
    </div>
  );
}

/* ---------- Apps ---------- */
const APPS = [
  { n: "DigiLocker", d: "Keep official documents safe", by: "Govt. of India", r: 4.3 },
  { n: "Aarogya Setu", d: "Health services & records", by: "Govt. of India", r: 4.2 },
  { n: "YouTube", d: "Videos, bhajans, cooking", by: "Google LLC", r: 4.1 },
  { n: "Google Maps", d: "Directions and bus routes", by: "Google LLC", r: 4.3 },
];
function AppsDemo() {
  const t = useT();
  const [inst, setInst] = useState<Record<string, "idle" | "loading" | "done">>({});
  return (
    <div>
      <PhoneFrame>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3"><Search className="h-5 w-5 text-muted-foreground" /><p className="text-muted-foreground">{t("Search apps")}</p></div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {APPS.map((a) => {
            const s = inst[a.n] ?? "idle";
            return (
              <div key={a.n} className="flex items-center gap-3 rounded-2xl bg-secondary p-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy font-bold text-primary-foreground">{a.n[0]}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-tight">{t(a.n)}</p>
                  <p className="text-xs text-muted-foreground">{t(a.by)} · <Star className="inline h-3 w-3" /> {a.r}</p>
                </div>
                <button
                  onClick={() => { setInst((x) => ({ ...x, [a.n]: "loading" })); setTimeout(() => setInst((x) => ({ ...x, [a.n]: "done" })), 1200); }}
                  disabled={s !== "idle"}
                  className={cn("rounded-full px-3 py-2 text-sm font-bold", s === "done" ? "bg-card" : "bg-success text-success-foreground")}
                >
                  {s === "idle" ? <><Download className="mr-1 inline h-4 w-4" />{t("Install")}</> : s === "loading" ? "…" : t("Open")}
                </button>
              </div>
            );
          })}
          <p className="flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-teal" />{t("Check the maker's name before installing.")}</p>
        </div>
      </PhoneFrame>
      <Hint>{t("Tap Install on any app to practise (nothing is really installed).")}</Hint>
    </div>
  );
}

export function Demo({ kind }: { kind: DemoKind }) {
  const t = useT();
  switch (kind) {
    case "phone": return <PhoneDemo />;
    case "whatsapp": return <WhatsAppDemo />;
    case "search": return <SearchDemo />;
    case "video": return <VideoDemo />;
    case "payment": return <PaymentDemo />;
    case "scam": return <ScamDemo />;
    case "apps": return <AppsDemo />;
  }
}

export { ChevronRight };
