import type { ReactNode } from "react";
import {
  ArrowLeft, Battery, Camera, Check, ChevronLeft, ChevronRight, ChevronUp, Circle, Globe, Image, Lock, MessageCircle,
  MessageSquare, Mic, Phone, PhoneOff, Play, Pause, Plus, Search, Send, Settings, Sun, Type, User, Users, Video, Volume2, Wifi,
} from "lucide-react";
import { useT } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import type { PhoneState } from "@/lib/phone";

type Tap = (id: string, value?: string) => void;
interface Props { state: PhoneState; onTap: Tap; highlight?: string | undefined; labels?: boolean }

const glow = "ring-4 ring-accent ring-offset-2 ring-offset-background animate-pulse";

export function PracticePhone({ state: s, onTap, highlight, labels }: Props) {
  const t = useT();
  const hl = (id: string) => (highlight === id ? glow : "");
  const B = ({ id, className, children, label }: { id: string; className?: string; children: ReactNode; label?: string }) => (
    <button type="button" data-tap={id} aria-label={label} onClick={(e) => { e.stopPropagation(); onTap(id); }} className={cn("min-h-11 rounded-xl transition active:scale-95", className, hl(id))}>{children}</button>
  );
  const Bar = ({ title, children }: { title: string; children?: ReactNode }) => (
    <div className="flex items-center gap-2 bg-primary px-3 py-3 text-primary-foreground">
      <span className="flex-1 truncate text-lg font-bold">{t(title)}</span>{children}
    </div>
  );
  const Row = ({ id, icon: I, label, right }: { id: string; icon: typeof Phone; label: string; right?: ReactNode }) => (
    <B id={id} className="flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left text-lg font-bold hover:bg-secondary"><I className="h-6 w-6 text-teal" /><span className="flex-1">{t(label)}</span>{right}</B>
  );
  const Field = ({ id, value, placeholder, done }: { id: string; value: string; placeholder: string; done?: string }) => (
    <div className="flex gap-2">
      <input aria-label={t(placeholder)} value={value} placeholder={t(placeholder)} onChange={(e) => onTap(id, e.target.value)}
        className={cn("min-h-12 flex-1 rounded-xl border-2 border-border bg-background px-3 text-lg", hl(id))} />
      {done && <B id={done} className="bg-teal px-4 font-bold text-teal-foreground">{t("OK")}</B>}
    </div>
  );
  const apps = [
    { id: "app-phone", icon: Phone, label: "Phone", c: "bg-success text-primary-foreground" },
    { id: "app-contacts", icon: Users, label: "Contacts", c: "bg-teal text-teal-foreground" },
    { id: "app-messages", icon: MessageSquare, label: "Messages", c: "bg-primary text-primary-foreground" },
    { id: "app-whatsapp", icon: MessageCircle, label: "WhatsApp", c: "bg-success text-primary-foreground" },
    { id: "app-camera", icon: Camera, label: "Camera", c: "bg-secondary text-primary" },
    { id: "app-gallery", icon: Image, label: "Gallery", c: "bg-orange-soft text-accent" },
    { id: "app-chrome", icon: Globe, label: "Chrome", c: "bg-accent text-accent-foreground" },
    { id: "app-settings", icon: Settings, label: "Settings", c: "bg-muted text-foreground" },
  ];
  const AppGrid = ({ list }: { list: typeof apps }) => (
    <div className="grid grid-cols-4 gap-3 p-4">
      {list.map((a) => (
        <B key={a.id} id={a.id} className="flex flex-col items-center gap-1 text-xs font-bold">
          <span className={cn("grid h-12 w-12 place-items-center rounded-2xl", a.c)}><a.icon className="h-6 w-6" /></span>{t(a.label)}
        </B>
      ))}
    </div>
  );
  const contact = s.contacts[s.contactIdx];

  let body: ReactNode;
  switch (s.screen) {
    case "off": body = <div className="grid h-full place-items-center bg-foreground text-sm text-background/60">{t("Screen off")}</div>; break;
    case "lock": body = (
      <div className="flex h-full flex-col items-center justify-between bg-primary py-10 text-primary-foreground">
        <div className="text-center"><Lock className="mx-auto h-6 w-6" /><p className="mt-3 font-display text-5xl font-bold">9:41</p><p>{t("Tuesday, 24 November")}</p></div>
        <B id="unlock" className="flex flex-col items-center px-6 py-2"><ChevronUp className="h-8 w-8" /><span className="font-bold">{t("Swipe up to open")}</span><span className="mt-2 h-1.5 w-24 rounded-full bg-primary-foreground" /></B>
      </div>); break;
    case "home": body = (
      <div className="flex h-full flex-col bg-teal-soft">
        <p className="p-4 text-center font-display text-4xl font-bold">9:41</p>
        <div className="flex flex-1 items-start">
          {s.homePage === 1 && <B id="swipe-right" label={t("Previous page")} className="mt-8 px-1"><ChevronLeft className="h-7 w-7" /></B>}
          <div className="flex-1">{s.homePage === 0 ? <AppGrid list={apps.slice(4)} /> : <p className="p-6 text-center font-bold text-muted-foreground">{t("Page 2 – no more apps here")}</p>}</div>
          {s.homePage === 0 && <B id="swipe-left" label={t("Next page")} className="mt-8 px-1"><ChevronRight className="h-7 w-7" /></B>}
        </div>
        <B id="drawer-open" label={t("All apps")} className="mx-auto px-6"><ChevronUp className="h-7 w-7" /></B>
        <AppGrid list={apps.slice(0, 4)} />
      </div>); break;
    case "drawer": body = (
      <div className="flex h-full flex-col"><Bar title="All apps" />
        <div className={cn("flex-1 overflow-y-auto", hl("drawer-scroll"))} onScroll={() => !s.scrolled && onTap("drawer-scroll")}>
          <AppGrid list={apps} /><AppGrid list={apps} />
          {!s.scrolled && <B id="drawer-scroll" className="mx-auto mb-3 block bg-secondary px-4 font-bold">{t("Scroll down")}</B>}
        </div>
      </div>); break;
    case "dialer": body = (
      <div className="flex h-full flex-col"><Bar title="Phone"><B id="dial-contacts" className="bg-primary-foreground/15 px-3 text-sm font-bold">{t("Contacts")}</B></Bar>
        <p className="h-14 p-3 text-center font-display text-3xl font-bold tracking-wider" aria-live="polite">{s.dial}</p>
        <div className="grid grid-cols-3 gap-2 px-6">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((k) => <B key={k} id={`key-${k}`} className="h-12 bg-secondary text-2xl font-bold">{k}</B>)}
        </div>
        <div className="mt-3 flex items-center justify-center gap-6">
          <B id="dial-call" label={t("Call")} className="grid h-16 w-16 place-items-center rounded-full bg-success text-primary-foreground"><Phone className="h-7 w-7" /></B>
          <B id="dial-delete" className="px-3 font-bold">⌫</B>
        </div>
      </div>); break;
    case "calling": case "waCall": case "waVideo": {
      const end = s.screen === "calling" ? "call-end" : "wa-end";
      body = (
        <div className={cn("flex h-full flex-col items-center justify-between py-10", s.screen === "waVideo" ? "bg-foreground text-background" : "bg-primary text-primary-foreground")}>
          <div className="text-center"><span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary-foreground/20"><User className="h-10 w-10" /></span>
            <p className="mt-3 text-2xl font-bold">{s.screen === "calling" ? s.caller?.name : t("Anita (Daughter)")}</p>
            <p>{t(s.screen === "waVideo" ? "Practice video call…" : "Practice call – calling…")}</p></div>
          <B id={end} label={t("End call")} className="grid h-16 w-16 place-items-center rounded-full bg-destructive text-destructive-foreground"><PhoneOff className="h-7 w-7" /></B>
        </div>); break;
    }
    case "contacts": {
      const q = s.contactQuery.toLowerCase();
      body = (
        <div className="relative flex h-full flex-col"><Bar title="Contacts" />
          <div className="p-3">{Field({ id: "contact-search-input", value: s.contactQuery, placeholder: "Search contacts" })}</div>
          <div className="flex-1 overflow-y-auto">{s.contacts.map((c, i) => c.name.toLowerCase().includes(q) && (
            <Row key={i} id={`contact-${i}`} icon={User} label={c.name} />))}</div>
          <B id="contact-add" label={t("Add contact")} className="absolute bottom-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground"><Plus className="h-7 w-7" /></B>
        </div>); break;
    }
    case "contact": body = (
      <div className="flex h-full flex-col"><Bar title="Contact" />
        <div className="p-6 text-center"><span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-soft"><User className="h-10 w-10 text-teal" /></span>
          <p className="mt-3 text-2xl font-bold">{contact?.name}</p><p className="text-lg">{contact?.number}</p>
          <B id="contact-call" className="mt-5 inline-flex items-center gap-2 bg-success px-6 font-bold text-primary-foreground"><Phone className="h-5 w-5" />{t("Call")}</B></div>
      </div>); break;
    case "addContact": body = (
      <div className="flex h-full flex-col"><Bar title="New contact"><B id="contact-save" className="bg-primary-foreground/15 px-3 font-bold">{t("Save")}</B></Bar>
        <div className="space-y-4 p-4">
          {Field({ id: "input-name", value: s.draftName, placeholder: "Name", done: "name-done" })}
          {Field({ id: "input-number", value: s.draftNumber, placeholder: "Phone number", done: "number-done" })}
        </div>
      </div>); break;
    case "messages": body = (
      <div className="flex h-full flex-col"><Bar title="Messages" />
        <p className="m-3 rounded-2xl bg-secondary p-3">{t("Bank: Your OTP is 4821. Never share this code with anyone.")}</p>
        <p className="m-3 rounded-2xl bg-secondary p-3">{t("Anita: Reached home safely.")}</p>
      </div>); break;
    case "whatsapp": body = (
      <div className="flex h-full flex-col"><Bar title="WhatsApp" /><Row id="wa-chat-0" icon={User} label="Anita (Daughter)" /><Row id="wa-chat-1" icon={Users} label="Family Group" /></div>); break;
    case "chat": body = (
      <div className="flex h-full flex-col"><Bar title="Anita (Daughter)">
          <B id="wa-call" label={t("Voice call")} className="px-2"><Phone className="h-5 w-5" /></B>
          <B id="wa-video" label={t("Video call")} className="px-2"><Video className="h-5 w-5" /></B></Bar>
        <div className="flex-1 space-y-2 overflow-y-auto bg-teal-soft p-3" aria-live="polite">
          {s.chat.map((m, i) => m.voice ? (
            <B key={i} id="wa-voice-play" className="flex items-center gap-2 bg-card px-3 py-2 font-bold">{s.voicePlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}<Mic className="h-4 w-4" />{t("Voice message")} 0:08</B>
          ) : (
            <p key={i} className={cn("max-w-[80%] rounded-2xl px-3 py-2", m.me ? "ml-auto bg-success/20" : "bg-card")}>{m.me ? m.text : t(m.text)}</p>
          ))}
        </div>
        <div className="flex gap-2 p-2"><div className="flex-1">{Field({ id: "wa-input", value: s.typed, placeholder: "Message" })}</div>
          <B id="wa-send" label={t("Send")} className="grid w-12 place-items-center rounded-full bg-success text-primary-foreground"><Send className="h-5 w-5" /></B></div>
      </div>); break;
    case "chrome": body = (
      <div className="flex h-full flex-col p-4"><p className="my-6 text-center font-display text-4xl font-bold">Google</p>
        {Field({ id: "chrome-input", value: s.query, placeholder: "Search or type web address" })}
        <B id="chrome-go" className="mx-auto mt-4 flex items-center gap-2 bg-primary px-6 font-bold text-primary-foreground"><Search className="h-5 w-5" />{t("Search")}</B>
      </div>); break;
    case "results": body = (
      <div className="flex h-full flex-col"><Bar title={s.query} />
        {[["Ad", "Buy cheap phones – limited offer"], ["", "Weather today – India Meteorological Department"], ["", "Simple guide – Wikipedia"]].map(([ad, title], i) => (
          <B key={i} id={`result-${i}`} className="m-2 block bg-card p-3 text-left">{ad && <span className="mr-2 rounded bg-orange-soft px-2 text-xs font-bold text-accent">{t("Ad")}</span>}<span className="font-bold text-teal underline">{t(title ?? "")}</span></B>
        ))}
      </div>); break;
    case "page": body = <div className="flex h-full flex-col"><Bar title="Website" /><p className="p-4 text-lg">{t("This is a practice website. Read slowly. Tap Back to return.")}</p></div>; break;
    case "camera": body = (
      <div className="flex h-full flex-col bg-foreground text-background">
        <div className="grid flex-1 place-items-center"><Sun className="h-16 w-16 opacity-50" /></div>
        <div className="flex items-center justify-around pb-6">
          <B id="cam-gallery" label={t("Gallery")} className="grid h-12 w-12 place-items-center bg-background/20"><Image className="h-6 w-6" /><span className="sr-only">{s.photos}</span></B>
          <B id="cam-shutter" label={t("Take photo")} className="h-16 w-16 rounded-full border-4 border-background bg-background/80"><Circle className="sr-only" /></B>
          <span className="w-12" />
        </div>
      </div>); break;
    case "gallery": body = (
      <div className="flex h-full flex-col"><Bar title="Gallery" />
        <div className="grid grid-cols-3 gap-1 p-1">{Array.from({ length: Math.max(1, s.photos) }, (_, i) => <B key={i} id={`photo-${i}`} className="aspect-square rounded-none bg-teal-soft"><Sun className="mx-auto h-6 w-6 text-teal" /></B>)}</div>
      </div>); break;
    case "photo": body = <div className="grid h-full place-items-center bg-foreground"><Sun className="h-24 w-24 text-background/70" /></div>; break;
    case "settings": body = (
      <div className="flex h-full flex-col overflow-y-auto"><Bar title="Settings" />
        <Row id="set-wifi" icon={Wifi} label="Wi-Fi" right={<span className="text-sm">{s.wifiNet ?? (s.wifi ? t("On") : t("Off"))}</span>} />
        <Row id="data-toggle" icon={Globe} label="Mobile data" right={<Switch on={s.data} />} />
        <Row id="set-display" icon={Type} label="Display" /><Row id="set-sound" icon={Volume2} label="Sound" />
        <Row id="set-battery" icon={Battery} label="Battery" /><Row id="set-access" icon={User} label="Accessibility" />
      </div>); break;
    case "display": body = (
      <div className="flex h-full flex-col"><Bar title="Display" />
        <div className="space-y-5 p-4">
          <p className="font-bold">{t("Text size")}: {s.textSize}</p>
          <div className="flex gap-3"><B id="text-down" className="flex-1 bg-secondary text-lg font-bold">A−</B><B id="text-up" className="flex-1 bg-secondary text-2xl font-bold">A+</B></div>
          <p style={{ fontSize: `${0.8 + s.textSize * 0.2}rem` }}>{t("Sample text")}</p>
          <label className="block font-bold">{t("Brightness")}: {s.brightness}%
            <input type="range" min={10} max={100} value={s.brightness} onChange={(e) => onTap("bright-input", e.target.value)} className={cn("mt-2 h-8 w-full", hl("bright-input"))} /></label>
        </div>
      </div>); break;
    case "wifi": body = (
      <div className="flex h-full flex-col"><Bar title="Wi-Fi" />
        <Row id="wifi-toggle" icon={Wifi} label="Use Wi-Fi" right={<Switch on={s.wifi} />} />
        {s.wifi && <Row id="wifi-net-0" icon={Wifi} label="Sharma Home WiFi" right={s.wifiNet ? <Check className="h-5 w-5 text-success" /> : undefined} />}
      </div>); break;
    case "battery": body = <div className="flex h-full flex-col"><Bar title="Battery" /><p className="p-6 text-center text-4xl font-bold">78%</p><p className="px-4">{t("About 1 day left. Charge when it is below 20%.")}</p></div>; break;
    case "access": body = <div className="flex h-full flex-col"><Bar title="Accessibility" /><p className="p-4 text-lg">{t("Larger text, bold text, magnifier and read-aloud help you see and hear the phone better.")}</p></div>; break;
    case "sound": body = <div className="flex h-full flex-col"><Bar title="Sound" /><p className="p-4 text-lg font-bold">{t("Volume")}: {s.volume} / 10</p><div className="mx-4 h-4 rounded-full bg-secondary"><div className="h-4 rounded-full bg-teal" style={{ width: `${s.volume * 10}%` }} /></div></div>; break;
  }

  const side = (id: string, label: string, cls: string) => (
    <button type="button" aria-label={t(label)} data-tap={id} onClick={() => onTap(id)} className={cn("absolute w-3 rounded-r-md bg-primary", cls, hl(id))} />
  );
  const powerId = highlight === "power-tap" ? "power-tap" : "power";
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {side(powerId, "Power button", "-right-3 top-36 h-16")}
      {side("vol-up", "Volume up", "-left-3 top-28 h-12 rounded-l-md rounded-r-none")}
      {side("vol-down", "Volume down", "-left-3 top-44 h-12 rounded-l-md rounded-r-none")}
      {labels && <>
        <span className="absolute -right-2 top-28 translate-x-full text-xs font-bold">{t("Power")}</span>
        <span className="absolute -left-2 top-24 -translate-x-full text-xs font-bold">{t("Volume")}</span>
      </>}
      <div className="overflow-hidden rounded-[2.5rem] border-[10px] border-primary bg-card shadow-lift">
        <div onClick={() => highlight === "screen" && onTap("screen")} className={cn("relative h-[540px] overflow-hidden", hl("screen"))} style={{ filter: `brightness(${0.5 + s.brightness / 200})` }}>
          {body}
          {s.volumeShown && <div role="status" className="absolute left-2 top-16 flex items-center gap-2 rounded-xl bg-primary px-3 py-2 font-bold text-primary-foreground"><Volume2 className="h-5 w-5" />{s.volume}</div>}
        </div>
        <div className="flex items-center justify-around bg-primary py-2 text-primary-foreground">
          <button type="button" data-tap="nav-back" aria-label={t("Back")} onClick={() => onTap("nav-back")} className={cn("min-h-11 rounded-xl px-4", hl("nav-back"))}><ArrowLeft className="h-6 w-6" /></button>
          <button type="button" data-tap="nav-home" aria-label={t("Home")} onClick={() => onTap("nav-home")} className={cn("min-h-11 rounded-xl px-4", hl("nav-home"))}><Circle className="h-6 w-6" /></button>
          <button type="button" data-tap="port" aria-label={t("Charging port")} onClick={() => onTap("port")} className={cn("h-3 w-10 rounded-full bg-primary-foreground/40", hl("port"))} />
        </div>
      </div>
    </div>
  );
}

function Switch({ on }: { on: boolean }) {
  return <span className={cn("relative h-7 w-12 rounded-full", on ? "bg-teal" : "bg-border")}><span className={cn("absolute top-1 h-5 w-5 rounded-full bg-card transition-all", on ? "left-6" : "left-1")} /></span>;
}
