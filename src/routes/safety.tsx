import { useT } from "@/lib/prefs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Headphones, KeyRound, Link2, MessageSquareWarning, PhoneCall, RotateCcw, ShieldCheck, Wallet, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, SpeakButton } from "@/components/site";
import { usePrefs } from "@/lib/prefs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Digital Safety Centre – Senior Connect" },
      { name: "description", content: "Learn to spot fake messages, suspicious links, OTP scams and fake customer-care calls. Play 'Real or Fake?'." },
      { property: "og:title", content: "Digital Safety Centre – Senior Connect" },
      { property: "og:description", content: "Spot scams and stay safe online with simple tips and a practice quiz." },
    ],
  }),
  component: SafetyPage,
});

const TOPICS = [
  { i: MessageSquareWarning, t: "Fake messages", d: "Watch for panic words: 'urgent', 'blocked', 'you won'. Spelling mistakes and unknown senders are warning signs." },
  { i: Link2, t: "Suspicious links", d: "Real bank links end in .co.in or .com with the exact name. Avoid links like 'sbi-update.xyz' or shortened bit.ly links." },
  { i: KeyRound, t: "OTP scams", d: "An OTP is a one-time secret code. NEVER share it — not with the bank, police, or courier. No genuine person needs it." },
  { i: Headphones, t: "Fake customer care", d: "Search numbers only on official websites. Real staff will never ask you to install apps like AnyDesk." },
  { i: Wallet, t: "Safe UPI payments", d: "PIN is only for sending money. Check the receiver's name. Don't scan QR codes sent by strangers to 'receive' money." },
  { i: PhoneCall, t: "If something feels wrong", d: "Stop. Don't reply. Tell family. Call 1930 or report at cybercrime.gov.in. Call your bank to block your card." },
];

const MSGS = [
  { from: "VM-SBIBNK", text: "Your account is BLOCKED. Update PAN within 2 hours: sbi-pan-verify.xyz", fake: true, why: "Panic, deadline and a strange link ending in .xyz." },
  { from: "Priya (Daughter)", text: "Hi Amma, I'll reach home by 7 pm. Shall I bring vegetables?", fake: false, why: "A normal message from a saved contact, asking nothing risky." },
  { from: "+91 98xxx xxx21", text: "Congrats! You won ₹25 lakh in KBC lottery. Pay ₹5,000 processing fee to claim.", fake: true, why: "You can't win a lottery you never entered. Never pay to 'claim' a prize." },
  { from: "AX-APOLLO", text: "Reminder: Your appointment with Dr. Rao is tomorrow at 10:30 AM. Reply C to confirm.", fake: false, why: "An expected reminder with no link and no request for money or codes." },
  { from: "Courier Support", text: "Your parcel is on hold. Share the OTP sent to you to release delivery.", fake: true, why: "Asking for an OTP is ALWAYS a scam." },
  { from: "+44 7xxx xxx901", text: "Hello Mum, my phone broke, this is my new number. Need ₹20,000 urgently, please send now.", fake: true, why: "Unknown number pretending to be family and asking for money. Call your child on their old number first." },
  { from: "JD-ELECTY", text: "Your electricity bill of ₹842 is due on 5 Nov. Pay via the official BESCOM app or office.", fake: false, why: "Points you to the official app, no threats or unknown links." },
  { from: "+91 70xxx xxx45", text: "To RECEIVE ₹2,000 refund, enter your UPI PIN on the request I sent.", fake: true, why: "You never need your UPI PIN to receive money. The PIN is only for sending." },
  { from: "Bank Helpline (Google)", text: "Sir, I am from customer care. Install AnyDesk so I can fix your account.", fake: true, why: "Real bank staff never ask you to install screen-sharing apps. Call the number on your card." },
];

function SafetyPage() {
  const t = useT();
  const { saveScamScore } = usePrefs();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const finished = i >= MSGS.length;
  const m = MSGS[Math.min(i, MSGS.length - 1)];
  if (!m) return null;

  const answer = (fake: boolean) => {
    setPick(fake);
    if (fake === m.fake) setScore((s) => s + 1);
  };
  const nextQ = () => {
    const ni = i + 1;
    if (ni >= MSGS.length) saveScamScore(score);
    setI(ni); setPick(null);
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-14">
        <PageHeading eyebrow={t("Digital safety centre")} title={t("Stay safe. Stay confident.")} sub={t("Scammers rely on panic. These simple rules help you pause, check and stay protected.")} />
        <div className="mt-6 flex flex-wrap gap-3">
          <SpeakButton text={TOPICS.map((topic) => `${t(topic.t)}. ${t(topic.d)}`).join(" ")} />
          <p className="flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-2 font-bold text-destructive"><AlertTriangle className="h-5 w-5" />{t("Never share OTP, PIN or passwords — with anyone.")}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <div key={topic.t} className="card-hover rounded-3xl border border-border bg-card p-7">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-soft text-teal"><topic.i className="h-7 w-7" /></span>
              <h2 className="mt-5 text-2xl font-bold">{t(topic.t)}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{t(topic.d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5" id="real-or-fake">
        <div className="rounded-[2.5rem] bg-navy p-6 text-primary-foreground sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-80">{t("Practice game")}</p>
          <h2 className="mt-2 text-4xl font-bold">{t("Real or Fake?")}</h2>
          <p className="mt-2 text-lg opacity-85">{t("All messages below are fictional examples.")}</p>

          {!finished ? (
            <div className="mt-8">
              <div className="flex flex-wrap justify-between gap-2 text-base font-bold opacity-85"><span>{t("Message {number} of {total}", { number: i + 1, total: MSGS.length })}</span><span>{t("Score: {score}", { score })}</span></div>
              <div key={i} className="mt-3 rounded-3xl bg-card p-6 text-card-foreground page-enter">
                <p className="text-sm font-bold text-muted-foreground">{t("From: {sender}", { sender: t(m.from) })}</p>
                <p className="mt-2 text-xl">{t(m.text)}</p>
              </div>
              {pick === null ? (
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <Button variant="teal" size="xl" onClick={() => answer(false)}><CheckCircle2 />{t("Real")}</Button>
                  <Button variant="hero" size="xl" onClick={() => answer(true)}><AlertTriangle />{t("Fake")}</Button>
                </div>
              ) : (
                <div className="mt-5 page-enter">
                  <p className={cn("flex gap-3 rounded-2xl p-5 text-lg text-card-foreground", pick === m.fake ? "bg-teal-soft" : "bg-orange-soft")}>
                    {pick === m.fake ? <CheckCircle2 className="h-6 w-6 shrink-0 text-success" /> : <XCircle className="h-6 w-6 shrink-0 text-destructive" />}
                    <span><strong>{pick === m.fake ? t("Correct! ") : t("Not quite. ")}{m.fake ? t("This is FAKE.") : t("This is REAL.")} </strong>{t(m.why)}</span>
                  </p>
                  <Button variant="soft" size="xl" className="mt-4" onClick={nextQ}>{i + 1 < MSGS.length ? t("Next message") : t("See my result")}</Button>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl bg-card p-8 text-center text-card-foreground page-enter">
              <ShieldCheck className="mx-auto h-14 w-14 text-teal" />
              <p className="mt-3 font-display text-3xl font-bold">{t("You spotted {score} of {total}", { score, total: MSGS.length })}</p>
              <p className="mt-2 text-lg">{score >= 5 ? t("Excellent! You've earned the Scam Spotter badge.") : t("Good effort! Read the tips above and try again.")}</p>
              <Button variant="navy" size="xl" className="mt-5" onClick={() => { setI(0); setScore(0); setPick(null); }}><RotateCcw />{t("Play again")}</Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
