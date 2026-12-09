import { Smartphone } from "lucide-react";
import { useT } from "@/lib/prefs";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { ICONS, PageHeading, toneClass } from "@/components/site";
import { LESSONS } from "@/lib/lessons";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Learn Digital Skills – Senior Connect" },
      { name: "description", content: "Seven simple lessons: smartphone basics, WhatsApp, Google, video calls, UPI safety, scams and useful apps." },
      { property: "og:title", content: "Learn Digital Skills – Senior Connect" },
      { property: "og:description", content: "Step-by-step lessons with practice and quizzes." },
    ],
  }),
  component: LearnPage,
});

function LearnPage() {
  const t = useT();
  const { progress } = usePrefs();
  const pct = Math.round((progress.completed.length / LESSONS.length) * 100);
  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <PageHeading eyebrow={t("Learning dashboard")} title={t("Learn at your own pace")} sub={t("Pick any lesson. Each has simple steps, a practice screen and a short quiz.")} />
      <div className="mt-8 max-w-xl rounded-3xl bg-card p-6 shadow-soft">
        <div className="flex justify-between text-lg font-bold"><span>{t("Your progress")}</span><span>{progress.completed.length} / {LESSONS.length}</span></div>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-teal transition-all duration-700" style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((l, i) => {
          const Icon = ICONS[l.icon] ?? ICONS["Smartphone"] ?? Smartphone;
          const done = progress.completed.includes(l.id);
          return (
            <Link key={l.id} to="/learn/$lessonId" params={{ lessonId: l.id }} className="card-hover relative rounded-3xl border border-border bg-card p-7">
              {done && <span className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-sm font-bold text-success"><CheckCircle2 className="h-4 w-4" />{t("Done")}</span>}
              <span className={`grid h-16 w-16 place-items-center rounded-2xl ${toneClass[l.tone]}`}><Icon className="h-8 w-8" /></span>
              <p className="mt-5 text-sm font-bold text-muted-foreground">{t("Lesson")} {i + 1}</p>
              <h2 className="text-2xl font-bold">{t(l.title)}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{t(l.short)}</p>
              <p className="mt-5 font-bold text-teal">{done ? t("Review lesson →") : t("Start lesson →")}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
