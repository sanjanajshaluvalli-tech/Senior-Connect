import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Lock, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpeakButton } from "@/components/site";
import { PracticePhone } from "@/components/PracticePhone";
import { getGuided, GUIDED, guidedTap, isLevelUnlocked, LEVEL_NAMES, SCREEN_HELP, startState } from "@/lib/guided";
import { reducePhone } from "@/lib/phone";
import { usePrefs, useT } from "@/lib/prefs";

export const Route = createFileRoute("/practice/$guidedId")({
  loader: ({ params }) => {
    const lesson = getGuided(params.guidedId);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.lesson.title} – Practice – Senior Connect` },
          { name: "description", content: loaderData.lesson.short },
          { property: "og:title", content: `${loaderData.lesson.title} – Senior Connect` },
          { property: "og:description", content: loaderData.lesson.short },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Practice unavailable – Senior Connect" }],
  }),
  component: GuidedPage,
});

function GuidedPage() {
  const t = useT();
  const { lesson } = Route.useLoaderData();
  const { progress, markGuided, setCurrent } = usePrefs();
  const [stepIdx, setStep] = useState(0);
  const [phone, setPhone] = useState(() => startState(lesson));
  const [note, setNote] = useState<{ kind: "good" | "hint"; text: string } | null>(null);
  const [help, setHelp] = useState(false);
  const step = lesson.steps[stepIdx];
  const finished = stepIdx >= lesson.steps.length;
  const unlocked = isLevelUnlocked(lesson.level, progress.guided) || progress.guided.includes(lesson.id);
  const nextLesson = GUIDED[GUIDED.findIndex((g) => g.id === lesson.id) + 1];

  useEffect(() => { setCurrent(lesson.id); }, [lesson.id, setCurrent]);
  useEffect(() => { if (finished) markGuided(lesson.id); }, [finished, lesson.id, markGuided]);
  useEffect(() => {
    if (!phone.pendingReply) return;
    const timer = setTimeout(() => setPhone((p) => reducePhone(p, "wa-reply")), 1500);
    return () => clearTimeout(timer);
  }, [phone.pendingReply]);

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <Lock className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-4xl font-bold">{t("This level is not open yet")}</h1>
        <p className="mt-3 text-xl">{t("Finish all lessons in the level before to open this level.")}</p>
        <Button asChild variant="hero" size="xl" className="mt-6"><Link to="/practice">{t("See all practice lessons")}</Link></Button>
      </div>
    );
  }

  const onTap = (id: string, value?: string) => {
    if (finished) { setPhone((p) => reducePhone(p, id, value)); return; }
    const r = guidedTap(step, phone, id, value);
    setPhone(r.state);
    if (r.kind === "correct") { setNote({ kind: "good", text: "Well done! That is right." }); setHelp(false); setStep((i) => i + 1); }
    else if (r.kind === "wrong") setNote({ kind: "hint", text: "That is okay. Look for the glowing place and tap there." });
    else if (r.kind === "not-ready") setNote({ kind: "hint", text: "First type something in the box, then tap again." });
    else if (r.kind === "read-first") setNote({ kind: "hint", text: "Read this step first, then tap Next." });
  };
  const restart = () => { setStep(0); setPhone(startState(lesson)); setNote(null); };

  return (
    <article className="mx-auto max-w-7xl px-5 py-10">
      <Link to="/practice" className="inline-flex items-center gap-2 text-lg font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-5 w-5" />{t("All practice lessons")}</Link>
      <p className="mt-6 font-bold text-teal">{t(LEVEL_NAMES[lesson.level])}</p>
      <h1 className="text-4xl font-bold sm:text-5xl">{t(lesson.title)}</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="h-3 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuemin={0} aria-valuemax={lesson.steps.length} aria-valuenow={stepIdx}>
            <div className="h-full bg-teal transition-all" style={{ width: `${(Math.min(stepIdx, lesson.steps.length) / lesson.steps.length) * 100}%` }} />
          </div>
          {finished ? (
            <div className="mt-6 rounded-3xl bg-success/15 p-6">
              <p className="flex items-center gap-3 text-2xl font-bold text-success"><CheckCircle2 className="h-8 w-8" />{t(lesson.done)}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button variant="soft" size="xl" onClick={restart}><RotateCcw />{t("Practise again")}</Button>
                {nextLesson ? <Button asChild variant="hero" size="xl"><Link to="/practice/$guidedId" params={{ guidedId: nextLesson.id }}>{t(nextLesson.title)}<ArrowRight /></Link></Button>
                  : <Button asChild variant="teal" size="xl"><Link to="/dashboard">{t("See my progress")}<ArrowRight /></Link></Button>}
              </div>
            </div>
          ) : step && (
            <div className="mt-6 rounded-3xl border-2 border-teal/40 bg-card p-6">
              <p className="font-bold text-muted-foreground">{t("Step {number} of {total}", { number: stepIdx + 1, total: lesson.steps.length })}</p>
              <p className="mt-2 text-2xl font-bold leading-relaxed" aria-live="polite">{t(step.say)}</p>
              <SpeakButton key={`${stepIdx}`} className="mt-4" text={t(step.say)} />
              {!step.expect && <Button variant="hero" size="xl" className="mt-5" onClick={() => { setStep((i) => i + 1); setNote(null); }}>{t("Next")}<ArrowRight /></Button>}
            </div>
          )}
          {note && !finished && <p role="status" className={`mt-4 rounded-2xl p-4 text-lg font-bold ${note.kind === "good" ? "bg-success/15 text-success" : "bg-orange-soft text-accent"}`}>{t(note.text)}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="navy" size="xl" onClick={() => setHelp((v) => !v)} aria-expanded={help}><HelpCircle />{t("Need Help?")}</Button>
            <Button variant="soft" size="xl" onClick={restart}><RotateCcw />{t("Start again")}</Button>
          </div>
          {help && <div className="mt-4 rounded-3xl bg-teal-soft p-5 text-lg"><p>{t(SCREEN_HELP[phone.screen])}</p><SpeakButton className="mt-3" text={t(SCREEN_HELP[phone.screen])} /></div>}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <PracticePhone state={phone} onTap={onTap} highlight={finished ? undefined : step?.expect} labels={lesson.labels ?? false} />
          <p className="mt-4 text-center text-sm text-muted-foreground">{t("Practice phone – all names and numbers are made up.")}</p>
        </div>
      </div>
    </article>
  );
}
