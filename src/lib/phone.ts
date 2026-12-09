// Pure state machine for the practice smartphone. All data is fictional.
export type Screen =
  | "off" | "lock" | "home" | "drawer" | "dialer" | "calling" | "contacts" | "contact" | "addContact"
  | "messages" | "whatsapp" | "chat" | "waCall" | "waVideo" | "chrome" | "results" | "page"
  | "camera" | "gallery" | "photo" | "settings" | "display" | "wifi" | "battery" | "access" | "sound";

export interface Contact { name: string; number: string }
export interface Msg { me: boolean; text: string; voice?: boolean }

export interface PhoneState {
  screen: Screen;
  stack: Screen[];
  homePage: 0 | 1;
  dial: string;
  caller: Contact | null;
  contacts: Contact[];
  contactIdx: number;
  draftName: string;
  draftNumber: string;
  contactQuery: string;
  chat: Msg[];
  typed: string;
  pendingReply: boolean;
  voicePlaying: boolean;
  query: string;
  photos: number;
  textSize: number;
  brightness: number;
  wifi: boolean;
  wifiNet: string | null;
  data: boolean;
  volume: number;
  volumeShown: boolean;
  scrolled: boolean;
}

export const FICTIONAL_CONTACTS: Contact[] = [
  { name: "Anita (Daughter)", number: "90000 11111" },
  { name: "Ravi (Son)", number: "90000 22222" },
  { name: "Dr. Rao Clinic", number: "90000 33333" },
];

export function initialPhone(over: Partial<PhoneState> = {}): PhoneState {
  return {
    screen: "home", stack: [], homePage: 0, dial: "", caller: null,
    contacts: FICTIONAL_CONTACTS, contactIdx: 0, draftName: "", draftNumber: "", contactQuery: "",
    chat: [
      { me: false, text: "Good morning Amma! Did you have breakfast?" },
      { me: false, text: "Voice message", voice: true },
    ],
    typed: "", pendingReply: false, voicePlaying: false, query: "", photos: 0,
    textSize: 2, brightness: 60, wifi: true, wifiNet: null, data: true, volume: 5, volumeShown: false, scrolled: false,
    ...over,
  };
}

/** Actions that only change typed text or sliders; never counted as a wrong tap. */
export const FREE_ACTIONS = ["input-name", "input-number", "wa-input", "chrome-input", "contact-search-input", "bright-input"];

const APP_SCREENS: Record<string, Screen> = {
  "app-phone": "dialer", "app-contacts": "contacts", "app-messages": "messages", "app-whatsapp": "whatsapp",
  "app-camera": "camera", "app-gallery": "gallery", "app-settings": "settings", "app-chrome": "chrome",
};

function go(s: PhoneState, screen: Screen): PhoneState {
  return { ...s, stack: [...s.stack, s.screen], screen, volumeShown: false };
}

export function reducePhone(s: PhoneState, id: string, value?: string): PhoneState {
  if (id.startsWith("app-")) {
    const target = APP_SCREENS[id];
    return target && s.screen !== "off" && s.screen !== "lock" ? go(s, target) : s;
  }
  if (id.startsWith("key-") && s.screen === "dialer") return s.dial.length < 12 ? { ...s, dial: s.dial + id.slice(4) } : s;
  if (id.startsWith("contact-") && /^contact-\d+$/.test(id)) return { ...go(s, "contact"), contactIdx: Number(id.slice(8)) };
  if (id.startsWith("result-")) return go(s, "page");
  if (id.startsWith("photo-")) return go(s, "photo");
  switch (id) {
    case "power": return s.screen === "off" ? { ...s, screen: "lock", stack: [] } : { ...s, screen: "off", stack: [] };
    case "unlock": return s.screen === "lock" ? { ...s, screen: "home", stack: [] } : s;
    case "nav-home": return s.screen === "off" || s.screen === "lock" ? s : { ...s, screen: "home", stack: [], homePage: 0, volumeShown: false };
    case "nav-back": {
      if (s.screen === "off" || s.screen === "lock" || s.screen === "home") return s.homePage === 1 ? { ...s, homePage: 0 } : s;
      const stack = [...s.stack];
      const prev = stack.pop() ?? "home";
      return { ...s, screen: prev, stack, volumeShown: false };
    }
    case "swipe-left": return s.screen === "home" ? { ...s, homePage: 1 } : s;
    case "swipe-right": return s.screen === "home" ? { ...s, homePage: 0 } : s;
    case "drawer-open": return s.screen === "home" ? go(s, "drawer") : s;
    case "drawer-scroll": return { ...s, scrolled: true };
    case "vol-up": return { ...s, volume: Math.min(10, s.volume + 1), volumeShown: s.screen !== "off" };
    case "vol-down": return { ...s, volume: Math.max(0, s.volume - 1), volumeShown: s.screen !== "off" };
    case "dial-delete": return { ...s, dial: s.dial.slice(0, -1) };
    case "dial-call": return s.dial ? { ...go(s, "calling"), caller: { name: s.dial, number: s.dial } } : s;
    case "dial-contacts": return go(s, "contacts");
    case "call-end": return { ...s, screen: s.stack[s.stack.length - 1] ?? "home", stack: s.stack.slice(0, -1), caller: null };
    case "contact-call": {
      const c = s.contacts[s.contactIdx];
      return c ? { ...go(s, "calling"), caller: c } : s;
    }
    case "contact-add": return { ...go(s, "addContact"), draftName: "", draftNumber: "" };
    case "input-name": return { ...s, draftName: value ?? "" };
    case "input-number": return { ...s, draftNumber: (value ?? "").replace(/[^\d ]/g, "").slice(0, 12) };
    case "name-done": case "number-done": return s;
    case "contact-save": {
      if (!s.draftName.trim() || !s.draftNumber.trim()) return s;
      const contacts = [...s.contacts, { name: s.draftName.trim(), number: s.draftNumber.trim() }];
      return { ...s, contacts, contactIdx: contacts.length - 1, screen: "contact", stack: [...s.stack.slice(0, -1), "contacts"] };
    }
    case "contact-search-input": return { ...s, contactQuery: value ?? "" };
    case "wa-chat-0": return go(s, "chat");
    case "wa-input": return { ...s, typed: value ?? "" };
    case "wa-send": return s.typed.trim() ? { ...s, chat: [...s.chat, { me: true, text: s.typed.trim() }], typed: "", pendingReply: true } : s;
    case "wa-reply": return s.pendingReply ? { ...s, pendingReply: false, chat: [...s.chat, { me: false, text: "Thank you! Talk to you soon 😊" }] } : s;
    case "wa-voice-play": return { ...s, voicePlaying: !s.voicePlaying };
    case "wa-call": return go(s, "waCall");
    case "wa-video": return go(s, "waVideo");
    case "wa-end": return { ...s, screen: "chat", stack: s.stack.slice(0, -1) };
    case "chrome-search": return s;
    case "chrome-input": return { ...s, query: value ?? "" };
    case "chrome-go": return s.query.trim() ? go(s, "results") : s;
    case "cam-shutter": return { ...s, photos: s.photos + 1 };
    case "cam-gallery": return go(s, "gallery");
    case "set-display": return go(s, "display");
    case "set-wifi": return go(s, "wifi");
    case "set-battery": return go(s, "battery");
    case "set-access": return go(s, "access");
    case "set-sound": return go(s, "sound");
    case "data-toggle": return { ...s, data: !s.data };
    case "text-up": return { ...s, textSize: Math.min(4, s.textSize + 1) };
    case "text-down": return { ...s, textSize: Math.max(1, s.textSize - 1) };
    case "bright-input": return { ...s, brightness: Number(value ?? s.brightness) };
    case "wifi-toggle": return { ...s, wifi: !s.wifi, wifiNet: s.wifi ? null : s.wifiNet };
    case "wifi-net-0": return s.wifi ? { ...s, wifiNet: "Sharma Home WiFi" } : s;
    default: return s;
  }
}
