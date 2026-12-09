import { FREE_ACTIONS, initialPhone, reducePhone, type PhoneState, type Screen } from "./phone";

export interface GuidedStep {
  /** What to do, in simple words. */
  say: string;
  /** Simulator element the learner must tap. Absent = read-and-understand step. */
  expect?: string;
  /** Phone state field that must be filled before the tap counts. */
  requires?: "draftName" | "draftNumber" | "dial" | "typed" | "query";
}

export interface GuidedLesson {
  id: string;
  level: 1 | 2 | 3;
  title: string;
  short: string;
  start: Partial<PhoneState>;
  labels?: boolean;
  steps: GuidedStep[];
  done: string;
}

export const GUIDED: GuidedLesson[] = [
  {
    id: "know-your-phone", level: 1, title: "Understanding a smartphone", short: "Meet the screen, buttons and charging port.",
    start: { screen: "off" }, labels: true,
    steps: [
      { say: "A smartphone is a small computer that is also a telephone. You can call, send messages, take photos and see your family on video." },
      { say: "Hold the phone gently in one hand, with the screen facing you. Use the finger of your other hand to touch the screen." },
      { say: "This big glass part is the screen. Tap the screen once.", expect: "screen" },
      { say: "This is the power button on the right side. It turns the phone on and off. Tap the power button once.", expect: "power-tap" },
      { say: "These are the volume buttons. The top one makes sound louder. Tap the top volume button.", expect: "vol-up" },
      { say: "Now tap the lower volume button to make the sound softer.", expect: "vol-down" },
      { say: "At the bottom is the charging port. The charger cable goes in here. Tap the charging port.", expect: "port" },
    ],
    done: "Wonderful! You now know the main parts of a smartphone.",
  },
  {
    id: "turn-on-unlock", level: 1, title: "Turning on and unlocking", short: "Wake the phone and open the home screen.",
    start: { screen: "off" },
    steps: [
      { say: "Find the power button on the right side of the phone. It is glowing now." },
      { say: "Press and hold the power button for 2 seconds, until the screen lights up.", expect: "power" },
      { say: "This is the lock screen. It shows the time and date. It keeps your phone safe from accidental touches." },
      { say: "Put your finger on the line at the bottom and slide it up. You can also tap it.", expect: "unlock" },
      { say: "This is the home screen. All your apps are here. Each small picture is an app." },
    ],
    done: "Well done! You turned on the phone and unlocked it.",
  },
  {
    id: "home-screen", level: 1, title: "Using the home screen", short: "Tap, swipe, scroll, go home and change volume.",
    start: { screen: "home" },
    steps: [
      { say: "Each small picture is called an app icon. Tapping an icon opens that app." },
      { say: "Tap the Gallery icon once to open it.", expect: "app-gallery" },
      { say: "To return to the main screen, tap the round Home button at the bottom.", expect: "nav-home" },
      { say: "Slide your finger from right to left on the screen to see the next page. Or tap the arrow on the right.", expect: "swipe-left" },
      { say: "Now slide back, from left to right, or tap the arrow on the left.", expect: "swipe-right" },
      { say: "Tap the small up arrow above the bottom icons to see all your apps.", expect: "drawer-open" },
      { say: "Move the list up and down with your finger to scroll. Scroll the list of apps now.", expect: "drawer-scroll" },
      { say: "Tap the Back arrow at the bottom to go back.", expect: "nav-back" },
      { say: "Press the top volume button on the side to make sound louder.", expect: "vol-up" },
      { say: "Press the lower volume button to make sound softer.", expect: "vol-down" },
    ],
    done: "Excellent! You can tap, swipe, scroll and go home.",
  },
  {
    id: "make-call", level: 1, title: "Making a phone call", short: "Dial a number, call, end the call and call a contact.",
    start: { screen: "home" },
    steps: [
      { say: "Find the green Phone icon on the home screen. Tap it.", expect: "app-phone" },
      { say: "This is the dial pad. It has numbers from 0 to 9, like an old telephone." },
      { say: "Tap the number 9.", expect: "key-9" },
      { say: "Tap the number 0.", expect: "key-0" },
      { say: "Tap the number 1. You can see the numbers appear at the top.", expect: "key-1" },
      { say: "The green button with a phone picture starts the call. Tap the green call button.", expect: "dial-call", requires: "dial" },
      { say: "The phone is now calling. This is only practice — no real call is made. Wait and listen." },
      { say: "To finish a call, tap the red button.", expect: "call-end" },
      { say: "Now let us call someone saved in your phone. Tap Contacts at the top.", expect: "dial-contacts" },
      { say: "Tap the name Anita (Daughter).", expect: "contact-0" },
      { say: "Tap the green Call button to call Anita.", expect: "contact-call" },
      { say: "Tap the red button to end the call.", expect: "call-end" },
    ],
    done: "Great! You made a call and ended it.",
  },
  {
    id: "save-contact", level: 1, title: "Saving a contact", short: "Save a new name and number, then find it again.",
    start: { screen: "home" },
    steps: [
      { say: "Tap the Contacts icon on the home screen.", expect: "app-contacts" },
      { say: "Tap the round plus button to add a new contact.", expect: "contact-add" },
      { say: "Tap the Name box and type a name, for example Meena. Then tap OK.", expect: "name-done", requires: "draftName" },
      { say: "Tap the Phone box and type a number, for example 90000 44444. Then tap OK.", expect: "number-done", requires: "draftNumber" },
      { say: "Tap Save at the top.", expect: "contact-save" },
      { say: "The contact is saved. You can see the name and number." },
      { say: "Tap Back to see your contact list. To find someone later, type their name in the search box.", expect: "nav-back" },
    ],
    done: "You saved a new contact. You can now call them easily.",
  },
  {
    id: "whatsapp-guided", level: 2, title: "Using WhatsApp", short: "Find WhatsApp, send a message and make calls.",
    start: { screen: "home" },
    steps: [
      { say: "First we start at the home screen. Look for the green WhatsApp icon with a phone inside a speech bubble." },
      { say: "Tap the WhatsApp icon.", expect: "app-whatsapp" },
      { say: "This is the Chats screen. Each line is a person you talk to." },
      { say: "Tap Anita (Daughter) to open the chat.", expect: "wa-chat-0" },
      { say: "Tap the Message box at the bottom and type a short message, like Hello.", expect: "wa-input" },
      { say: "Tap the green send arrow.", expect: "wa-send", requires: "typed" },
      { say: "Your message is on the right in green. Anita's reply will appear on the left. Read it." },
      { say: "The message with a play button is a voice message. Tap play to listen.", expect: "wa-voice-play" },
      { say: "To talk by voice, tap the phone icon at the top.", expect: "wa-call" },
      { say: "Tap the red button to end the call.", expect: "wa-end" },
      { say: "To see each other, tap the camera icon at the top for a video call.", expect: "wa-video" },
      { say: "Tap the red button to end the video call and return to the chat.", expect: "wa-end" },
      { say: "Tap the Back arrow to return to the Chats screen.", expect: "nav-back" },
    ],
    done: "Brilliant! You can message and call your family on WhatsApp.",
  },
  {
    id: "camera-gallery", level: 2, title: "Camera and Gallery", short: "Take a photo and find it in your Gallery.",
    start: { screen: "home" },
    steps: [
      { say: "Find the Camera icon on the home screen and tap it.", expect: "app-camera" },
      { say: "The screen shows what the camera sees. The big white circle at the bottom takes the photo." },
      { say: "Hold still and tap the big white circle.", expect: "cam-shutter" },
      { say: "Your photo is saved. Tap the small picture in the corner to open the Gallery.", expect: "cam-gallery" },
      { say: "Here are your photos. Tap the newest photo to see it big.", expect: "photo-0" },
    ],
    done: "Lovely! You took a photo and found it in the Gallery.",
  },
  {
    id: "chrome-guided", level: 3, title: "Searching with Google", short: "Open Chrome, search a question and go back.",
    start: { screen: "home" },
    steps: [
      { say: "Find the round Chrome icon and tap it.", expect: "app-chrome" },
      { say: "This is the Google search page. The long box is the search bar." },
      { say: "Tap the search bar and type a simple question, for example: weather today.", expect: "chrome-input" },
      { say: "Tap the Search button.", expect: "chrome-go", requires: "query" },
      { say: "These are the search results. Each one is a different website. Results marked Ad are paid advertisements." },
      { say: "Tap the first result to open it.", expect: "result-0" },
      { say: "Tap the Back arrow to return to the results.", expect: "nav-back" },
    ],
    done: "Well done! You searched the internet on your own.",
  },
  {
    id: "phone-settings", level: 3, title: "Essential phone settings", short: "Text size, brightness, Wi-Fi, mobile data and battery.",
    start: { screen: "home" },
    steps: [
      { say: "Tap the grey Settings icon with a gear wheel.", expect: "app-settings" },
      { say: "Tap Display to change the text size and brightness.", expect: "set-display" },
      { say: "Tap the big A plus button to make text larger.", expect: "text-up" },
      { say: "Slide the brightness bar to make the screen comfortable.", expect: "bright-input" },
      { say: "Tap Back.", expect: "nav-back" },
      { say: "Tap Wi-Fi.", expect: "set-wifi" },
      { say: "Tap the home network named Sharma Home WiFi to connect. This is a practice network.", expect: "wifi-net-0" },
      { say: "Tap Back.", expect: "nav-back" },
      { say: "Mobile data uses your SIM card for internet. Tap the switch to turn it off.", expect: "data-toggle" },
      { say: "Tap the switch again to turn it back on.", expect: "data-toggle" },
      { say: "Tap Sound to set the volume.", expect: "set-sound" },
      { say: "Tap Back.", expect: "nav-back" },
      { say: "Tap Battery to see how much charge is left.", expect: "set-battery" },
      { say: "Tap Back.", expect: "nav-back" },
      { say: "Tap Accessibility to find helpful tools like larger text and read-aloud.", expect: "set-access" },
    ],
    done: "Excellent! You can now set up your phone to suit you.",
  },
];

/** Existing lessons placed in the journey. */
export const LEVEL_LESSONS: Record<1 | 2 | 3, string[]> = {
  1: ["smartphone-basics"],
  2: ["whatsapp", "video-calling"],
  3: ["internet-search", "useful-apps", "digital-payments", "online-safety"],
};

export const LEVEL_NAMES: Record<1 | 2 | 3, string> = {
  1: "Level 1 – Smartphone Beginner",
  2: "Level 2 – Communication",
  3: "Level 3 – Everyday Digital Skills",
};

export function getGuided(id: string) {
  return GUIDED.find(g => g.id === id);
}

/** A level opens when every guided lesson in the level before it is finished. Finished lessons always stay open. */
export function isLevelUnlocked(level: 1 | 2 | 3, guidedDone: string[]) {
  if (level === 1) return true;
  return GUIDED.filter(g => g.level === level - 1).every(g => guidedDone.includes(g.id));
}

export type TapResult = { kind: "correct" | "wrong" | "free" | "not-ready" | "read-first"; state: PhoneState };

/** Decide what a tap does during a guided step. Wrong taps never change the phone. */
export function guidedTap(step: GuidedStep | undefined, state: PhoneState, id: string, value?: string): TapResult {
  const free = FREE_ACTIONS.includes(id);
  if (free) {
    const next = reducePhone(state, id, value);
    return { kind: step?.expect === id && value ? "correct" : "free", state: next };
  }
  if (!step) return { kind: "free", state: reducePhone(state, id, value) };
  if (!step.expect) return { kind: "read-first", state };
  if (id !== step.expect) return { kind: "wrong", state };
  if (step.requires && !String(state[step.requires]).trim()) return { kind: "not-ready", state };
  return { kind: "correct", state: reducePhone(state, id, value) };
}

export function startState(lesson: GuidedLesson) {
  return initialPhone(lesson.start);
}

export const SCREEN_HELP: Record<Screen, string> = {
  off: "The phone screen is off. Press and hold the power button on the right side to turn it on.",
  lock: "This is the lock screen. Slide up from the bottom line to open the phone.",
  home: "This is the home screen. Each small picture is an app. Tap one to open it.",
  drawer: "This is the list of all apps. Move it up or down to scroll. Tap Back to return.",
  dialer: "This is the dial pad. Tap numbers, then the green button to call.",
  calling: "A practice call is happening. Tap the red button to end it.",
  contacts: "This is your list of saved people. Tap a name to see it, or the plus button to add someone.",
  contact: "This shows one saved person. Tap the green Call button to call them.",
  addContact: "Type a name and phone number, then tap Save.",
  messages: "These are text messages. Never share codes like OTP from any message.",
  whatsapp: "This is the WhatsApp Chats screen. Tap a name to open the conversation.",
  chat: "This is a conversation. Type in the box at the bottom and tap the green arrow to send.",
  waCall: "A practice WhatsApp voice call. Tap the red button to end it.",
  waVideo: "A practice WhatsApp video call. Tap the red button to end it.",
  chrome: "This is the Google search page. Tap the search bar and type your question.",
  results: "These are search results. Tap one to open it. Ad means it is paid advertising.",
  page: "This is a website. Tap Back to return to the results.",
  camera: "This is the camera. Tap the big white circle to take a photo.",
  gallery: "This is the Gallery with your photos. Tap a photo to see it big.",
  photo: "This shows one photo. Tap Back to return to the Gallery.",
  settings: "This is Settings. Tap a row to change it.",
  display: "Here you can change text size and screen brightness.",
  wifi: "Here you can connect to Wi-Fi internet at home.",
  battery: "This shows how much battery charge is left.",
  access: "These tools make the phone easier to see and hear.",
  sound: "Here you can make sounds louder or softer.",
};
