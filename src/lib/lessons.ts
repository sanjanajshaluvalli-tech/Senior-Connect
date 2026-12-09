export type DemoKind = "phone" | "whatsapp" | "search" | "video" | "payment" | "scam" | "apps";

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Lesson {
  id: string;
  title: string;
  short: string;
  icon: string; // lucide icon name key
  tone: "teal" | "orange" | "navy";
  intro: string;
  steps: { title: string; text: string }[];
  tip: string;
  demo: DemoKind;
  quiz: QuizQ[];
}

export const LESSONS: Lesson[] = [
  {
    id: "smartphone-basics",
    title: "Smartphone Basics",
    short: "Turn on, unlock, tap, swipe and find your apps.",
    icon: "Smartphone",
    tone: "teal",
    intro:
      "A smartphone is a small computer you hold in your hand. You use your finger to tap and slide on the glass screen. Nothing will break if you make a mistake — you can always go back.",
    steps: [
      { title: "Turn the phone on", text: "Press and hold the button on the side of the phone for 3 seconds until the screen lights up." },
      { title: "Unlock the screen", text: "Slide your finger up from the bottom of the screen. Enter your screen lock if you have one." },
      { title: "Tap to open", text: "Touch an app picture (called an icon) once, gently, to open it." },
      { title: "Go back home", text: "Swipe up from the bottom, or press the Home button, to return to the main screen." },
      { title: "Adjust the volume", text: "Use the long buttons on the side of the phone to make sounds louder or softer." },
      { title: "Adjust brightness", text: "Swipe down from the top of the screen. Move the brightness slider until the screen is comfortable to read." },
      { title: "Connect to Wi-Fi", text: "Open Settings, then Wi-Fi. Choose your trusted home network, enter its password privately, and tap Connect." },
    ],
    tip: "Tap gently. You do not need to press hard on the screen.",
    demo: "phone",
    quiz: [
      { q: "How do you open an app?", options: ["Shake the phone", "Tap the app icon once", "Press the volume button"], answer: 1, why: "A single gentle tap on the icon opens the app." },
      { q: "How do you return to the home screen?", options: ["Swipe up from the bottom or press Home", "Turn the phone off", "Wait for 10 minutes"], answer: 0, why: "Swiping up or pressing Home always takes you back." },
      { q: "If you tap the wrong thing, what happens?", options: ["The phone breaks", "You can simply go back", "You lose all your photos"], answer: 1, why: "Mistakes are fine — just press Back or Home." },
    ],
  },
  {
    id: "whatsapp",
    title: "WhatsApp & Messaging",
    short: "Send messages, photos and voice notes to family.",
    icon: "MessageCircle",
    tone: "orange",
    intro:
      "WhatsApp lets you send free messages, photos and voice notes to your family and friends using the internet.",
    steps: [
      { title: "Open WhatsApp", text: "Tap the green icon with a white phone inside a speech bubble." },
      { title: "Choose a person", text: "Tap the name of the person you want to talk to in the Chats list." },
      { title: "Type your message", text: "Tap the white box at the bottom that says 'Message' and type using the keyboard." },
      { title: "Send it", text: "Tap the green arrow button on the right. Two ticks mean it has been delivered." },
      { title: "Send a voice note", text: "Hold the microphone button, speak, then let go to send." },
      { title: "Save a contact", text: "Open Contacts, tap Add contact, enter the person's name and phone number, and tap Save. Open WhatsApp and choose that contact." },
      { title: "Send a photograph", text: "In the chat, tap the attachment or plus symbol, choose Photos, select a photograph, and tap Send." },
      { title: "Make a voice call", text: "Open the person's chat and tap the phone symbol at the top. Tap the red button to finish." },
      { title: "Make a video call", text: "Open the person's chat and tap the video camera at the top. Allow camera access if asked, then tap the red button to finish." },
      { title: "Join a group", text: "Ask a trusted family member to add you to their group. Only accept group invitations from people you know. Leave groups that ask for money or private details." },
    ],
    tip: "Two blue ticks mean the person has read your message.",
    demo: "whatsapp",
    quiz: [
      { q: "Which button sends your message?", options: ["The green arrow", "The camera", "The volume button"], answer: 0, why: "The green arrow on the right sends your typed message." },
      { q: "What do two blue ticks mean?", options: ["Message failed", "Message has been read", "Phone is charging"], answer: 1, why: "Blue ticks show the other person has read it." },
      { q: "A stranger on WhatsApp asks for money urgently. What should you do?", options: ["Send money quickly", "Ignore and block, then tell family", "Share your bank details"], answer: 1, why: "Never send money to strangers. Block them and tell someone you trust." },
    ],
  },
  {
    id: "internet-search",
    title: "Internet & Google Search",
    short: "Find news, recipes, bus times and more.",
    icon: "Search",
    tone: "navy",
    intro:
      "The internet is like a giant library. Google helps you find anything by typing a few words — like 'weather today' or 'temple timings'.",
    steps: [
      { title: "Open Chrome or Google", text: "Tap the round colourful Chrome icon or the 'G' Google icon." },
      { title: "Tap the search box", text: "Touch the long box at the top. A keyboard will appear." },
      { title: "Type simple words", text: "Type what you want, for example 'tomato rasam recipe'." },
      { title: "Tap Search", text: "Press the search or enter key on the keyboard." },
      { title: "Choose a result", text: "Tap a blue title to open that page. Press Back to see other results." },
      { title: "Visit a website safely", text: "Tap the address bar and enter a website address you know. Check the exact spelling. A padlock alone does not prove a website is trustworthy. Never share private codes on unfamiliar pages." },
    ],
    tip: "You can also tap the microphone and speak your question instead of typing.",
    demo: "search",
    quiz: [
      { q: "Where do you type your question?", options: ["In the search box", "On the battery icon", "In the clock"], answer: 0, why: "The search box at the top is where you type." },
      { q: "Results marked 'Sponsored' or 'Ad' are…", options: ["Always the best", "Paid advertisements", "Government websites"], answer: 1, why: "'Ad' means someone paid to show it — be careful." },
      { q: "Can you speak instead of typing?", options: ["No", "Yes, tap the microphone", "Only on computers"], answer: 1, why: "The microphone lets you search with your voice." },
    ],
  },
  {
    id: "video-calling",
    title: "Video Calling",
    short: "See your grandchildren's faces from anywhere.",
    icon: "Video",
    tone: "teal",
    intro:
      "A video call lets you see and talk to someone at the same time, even if they live far away. WhatsApp and Google Meet make this free.",
    steps: [
      { title: "Open the chat", text: "Open WhatsApp and tap the name of the person you want to call." },
      { title: "Tap the camera icon", text: "At the top right, tap the small video camera symbol." },
      { title: "Hold the phone in front", text: "Keep the phone at face level so they can see you clearly." },
      { title: "Use the buttons", text: "Tap the microphone to mute, the camera to switch view." },
      { title: "End the call", text: "Tap the big red button to finish the call." },
    ],
    tip: "Sit facing a window or a lamp so your face is bright and clear.",
    demo: "video",
    quiz: [
      { q: "Which button ends a video call?", options: ["The green button", "The big red button", "The volume button"], answer: 1, why: "The red button always ends the call." },
      { q: "Where should light come from?", options: ["Behind you", "In front of your face", "It doesn't matter"], answer: 1, why: "Light in front makes your face clear." },
      { q: "What does the microphone button do?", options: ["Mutes or unmutes your voice", "Takes a photo", "Ends the call"], answer: 0, why: "It switches your voice on or off." },
    ],
  },
  {
    id: "digital-payments",
    title: "Digital Payment Safety",
    short: "Use UPI safely to pay shops and bills.",
    icon: "Wallet",
    tone: "orange",
    intro:
      "UPI apps like BHIM, Google Pay and PhonePe let you pay by scanning a QR code. It is fast — and safe when you follow a few golden rules.",
    steps: [
      { title: "Scan the shop's QR code", text: "Open your UPI app and tap 'Scan'. Point the camera at the shop's QR code." },
      { title: "Check the name", text: "Make sure the name shown matches the shop you are paying." },
      { title: "Type the amount", text: "Enter the amount carefully. Check it twice." },
      { title: "Enter your PIN privately", text: "Type your UPI PIN only on your own phone, hiding the screen from others." },
      { title: "Wait for the green tick", text: "A success message with a green tick means payment is done." },
      { title: "Check payment confirmation", text: "Check the amount, receiver and success status in your app's payment history. If payment is pending, check again before paying twice. Do not trust a screenshot sent by someone else." },
      { title: "Reject suspicious requests", text: "Do not approve an unknown payment request. You do not need to scan a QR code or enter a UPI PIN to receive money. Call someone you trust if you are unsure." },
    ],
    tip: "You NEVER need to enter your PIN to RECEIVE money. Only to pay.",
    demo: "payment",
    quiz: [
      { q: "Someone says 'enter your PIN to receive ₹5,000'. This is…", options: ["Normal", "A scam", "A bank offer"], answer: 1, why: "A PIN is only needed to send money — never to receive." },
      { q: "Before paying, you should check…", options: ["The receiver's name and amount", "The weather", "Nothing"], answer: 0, why: "Always confirm who you are paying and how much." },
      { q: "Who can you share your UPI PIN with?", options: ["Bank staff on the phone", "Nobody", "Your neighbour"], answer: 1, why: "Your PIN is like your house key — share it with no one." },
    ],
  },
  {
    id: "online-safety",
    title: "Online Safety & Scams",
    short: "Spot fake messages, links and calls.",
    icon: "ShieldCheck",
    tone: "navy",
    intro:
      "Scammers pretend to be banks, delivery companies or even family. They create panic so you act fast. The safest response is always: stop, think, and ask someone you trust.",
    steps: [
      { title: "Notice urgency", text: "Messages saying 'act now' or 'account blocked' are red flags." },
      { title: "Never share OTP", text: "An OTP is a secret code. Banks will never ask for it." },
      { title: "Don't tap strange links", text: "Links with spelling mistakes or odd endings are dangerous." },
      { title: "Hang up on fake callers", text: "If a caller asks for card details, hang up and call your bank's official number." },
      { title: "Report it", text: "Call 1930 (India's cybercrime helpline) or visit cybercrime.gov.in." },
      { title: "Protect personal information", text: "Keep passwords, OTPs, UPI PINs and card details private. Do not send identity documents to strangers. Ask a trusted person before allowing an app to access your contacts or photos." },
    ],
    tip: "When in doubt, wait. Real banks never rush you.",
    demo: "scam",
    quiz: [
      { q: "Your 'bank' calls asking for an OTP. You should…", options: ["Share it quickly", "Hang up — banks never ask for OTP", "Send it by SMS"], answer: 1, why: "No real bank will ever ask for your OTP." },
      { q: "Which link looks suspicious?", options: ["sbi.co.in", "sbi-kyc-update.xyz/claim", "google.com"], answer: 1, why: "Odd words and endings like .xyz are warning signs." },
      { q: "India's cybercrime helpline number is…", options: ["100", "1930", "108"], answer: 1, why: "1930 is the national cybercrime helpline." },
    ],
  },
  {
    id: "useful-apps",
    title: "Useful Smartphone Apps",
    short: "Health, travel, news and entertainment apps.",
    icon: "LayoutGrid",
    tone: "teal",
    intro:
      "Apps are little tools on your phone. A few well-chosen apps can help you book doctors, check bus times, read news and enjoy music.",
    steps: [
      { title: "Open the Play Store", text: "Tap the colourful triangle icon called Play Store (or App Store on iPhone)." },
      { title: "Search the app name", text: "Type the app's name in the search box at the top." },
      { title: "Check it's official", text: "Look at the maker's name and the number of downloads." },
      { title: "Tap Install", text: "Tap the green Install button and wait." },
      { title: "Open and explore", text: "Tap Open. The app's icon is now on your home screen." },
    ],
    tip: "Only install apps from the official Play Store or App Store.",
    demo: "apps",
    quiz: [
      { q: "Where should you download apps from?", options: ["Links in SMS", "The official Play Store / App Store", "Any website"], answer: 1, why: "The official store checks apps for safety." },
      { q: "An app asks for access to your SMS and contacts for no reason…", options: ["Allow everything", "Be cautious and deny", "Share your OTP"], answer: 1, why: "Only give permissions an app really needs." },
      { q: "Which app helps with government documents?", options: ["DigiLocker", "A random game", "Calculator"], answer: 0, why: "DigiLocker safely stores official documents." },
    ],
  },
];

export const getLesson = (id: string) => LESSONS.find((l) => l.id === id);
