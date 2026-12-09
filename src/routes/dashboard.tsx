import { useT } from "@/lib/prefs";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, CheckCircle2, Lock, RotateCcw, Sprout, Target } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site";
import { LESSONS } from "@/lib/lessons";
import { GUIDED } from "@/lib/guided";
import { getBadges, usePrefs } from "@/lib/prefs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "My Learning Dashboard – Senior Connect" },
      { name: "description", content: "See your completed lessons, quiz scores, badges and your next recommended lesson." },
      { property: "og:title", content: "My Learning Dashboard – Senior Connect" },
      { property: "og:description", content: "Track your digital learning progress." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const t = useT();
  const { progress, resetProgress } = usePrefs();
  const done = progress.completed.length;
  const pct = Math.round((done / LESSONS.length) * 100);
  const nextLesson = LESSONS.find((l) => !progress.completed.includes(l.id));
  const badges = getBadges(progress);
  const totalScore = Object.values(progress.scores).reduce((a, b) => a + b, 0);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <PageHeading eyebrow={t("My learning")} title={t("Your progress")} sub={t("Saved only on this device, in this browser.")} />

      <div className="mt-10 rounded-3xl border border-border bg-card p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">{t("Step-by-step practice")}</p>
        <p className="mt-2 font-display text-3xl font-bold">{t("{done} of {total} practice lessons done", { done: GUIDED.filter((g) => progress.guided.includes(g.id)).length, total: GUIDED.length })}</p>
        {(() => { const cur = GUIDED.find((g) => g.id === progress.current) ?? GUIDED.find((g) => !progress.guided.includes(g.id)); return cur ? (
          <Button asChild variant="teal" size="xl" className="mt-5"><Link to="/practice/$guidedId" params={{ guidedId: cur.id }}>{t("Continue")}: {t(cur.title)}</Link></Button>
        ) : null; })()}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-navy p-8 text-primary-foreground lg:col-span-2">
          <p className="text-lg opacity-85">{t("Overall progress")}</p>
          <p className="font-display text-6xl font-bold">{pct}%</p>
          <div className="mt-4 h-4 overflow-hidden rounded-full bg-primary-foreground/15"><div className="h-full rounded-full bg-accent transition-all duration-700" style={{ width: `${pct}%` }} /></div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <Stat i={CheckCircle2} n={`${done}/${LESSONS.length}`} l={t("Lessons done")} />
            <Stat i={Target} n={String(totalScore)} l={t("Quiz points")} />
            <Stat i={Award} n={String(badges.filter((b) => b.earned).length)} l={t("Badges")} />
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">{t("Recommended next")}</p>
          {nextLesson ? (
            <>
              <p className="mt-3 font-display text-3xl font-bold">{t(nextLesson.title)}</p>
              <p className="mt-2 text-lg text-muted-foreground">{t(nextLesson.short)}</p>
              <Button asChild variant="hero" size="xl" className="mt-6"><Link to="/learn/$lessonId" params={{ lessonId: nextLesson.id }}>{t("Continue")}</Link></Button>
            </>
          ) : (
            <>
              <p className="mt-3 font-display text-3xl font-bold">{t("All done! 🎉")}</p>
              <p className="mt-2 text-lg text-muted-foreground">{t("You've completed every lesson. Try the Real or Fake game.")}</p>
              <Button asChild variant="teal" size="xl" className="mt-6"><Link to="/safety">{t("Play Real or Fake")}</Link></Button>
            </>
          )}
        </div>
      </div>

      <h2 className="mt-14 text-3xl font-bold">{t("Lessons & quiz scores")}</h2>
      {done === 0 ? (
        <div className="mt-6 rounded-3xl border-2 border-dashed border-border bg-card p-10 text-center">
          <Sprout className="mx-auto h-14 w-14 text-teal" />
          <p className="mt-3 font-display text-2xl font-bold">{t("Your learning garden is ready to grow")}</p>
          <p className="mt-2 text-lg text-muted-foreground">{t("Complete your first lesson and it will appear here.")}</p>
          <Button asChild variant="navy" size="xl" className="mt-5"><Link to="/learn"><BookOpen />{t("Start first lesson")}</Link></Button>
        </div>
      ) : (
        <div className="mt-6 grid gap-3">
          {LESSONS.map((l) => {
            const ok = progress.completed.includes(l.id);
            const s = progress.scores[l.id];
            return (
              <Link key={l.id} to="/learn/$lessonId" params={{ lessonId: l.id }} className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-4 hover:border-teal">
                <span className="flex items-center gap-3 text-lg font-bold">
                  {ok ? <CheckCircle2 className="h-6 w-6 text-success" /> : <span className="h-6 w-6 rounded-full border-2 border-border" />}
                  {t(l.title)}
                </span>
                <span className="shrink-0 text-muted-foreground">{s !== undefined ? t("Quiz {score}/3", { score: s }) : t("No quiz yet")}</span>
              </Link>
            );
          })}
          <p className="text-lg text-muted-foreground">{t("Real or Fake best score:")} <strong className="text-foreground">{progress.scamScore ?? t("not played")}</strong></p>
        </div>
      )}

      <h2 className="mt-14 text-3xl font-bold">{t("Achievement badges")}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <div key={b.id} className={cn("flex items-center gap-4 rounded-3xl border p-6 transition", b.earned ? "border-accent bg-orange-soft shadow-soft" : "border-border bg-card opacity-70")}>
            <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-full", b.earned ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground")}>
              {b.earned ? <Award className="h-8 w-8" /> : <Lock className="h-7 w-7" />}
            </span>
            <div><p className="text-xl font-bold">{t(b.name)}</p><p className="text-muted-foreground">{t(b.desc)}</p></div>
          </div>
        ))}
      </div>

      <Button variant="soft" size="xl" className="mt-12" onClick={() => { if (confirm(t("Start over? This clears your progress on this device."))) { resetProgress(); toast(t("Progress cleared. A fresh start!")); } }}>
        <RotateCcw />{t("Reset my progress")}</Button>
    </section>
  );
}

function Stat({ i: I, n, l }: { i: typeof Award; n: string; l: string }) {
  const t = useT();
  return (
    <div className="rounded-2xl bg-primary-foreground/10 p-4">
      <I className="h-6 w-6 text-accent" />
      <p className="mt-2 font-display text-3xl font-bold">{n}</p>
      <p className="text-sm opacity-85">{l}</p>
    </div>
  );
}
