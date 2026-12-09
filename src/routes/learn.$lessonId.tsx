import { Smartphone } from "lucide-react";
import { useT } from "@/lib/prefs";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ICONS, SpeakButton, toneClass } from "@/components/site";
import { Demo } from "@/components/demos";
import { Quiz } from "@/components/Quiz";
import { LessonVideo } from "@/components/LessonVideo";
import { localize } from "@/lib/translations";
import { getLesson, LESSONS } from "@/lib/lessons";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/learn/$lessonId")({
  loader: ({ params }) => {
    const lesson = getLesson(params.lessonId);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { title: `${loaderData.lesson.title} – Senior Connect` },
          { name: "description", content: loaderData.lesson.short },
          { property: "og:title", content: `${loaderData.lesson.title} – Senior Connect` },
          { property: "og:description", content: loaderData.lesson.short },
        ]
      : [{ title: "Lesson unavailable – Senior Connect" }, { name: "robots", content: "noindex" }],
  }),
  component: LessonPage,
});

function LessonPage() {
  const t = useT();
  const { lesson } = Route.useLoaderData();
  const { progress, markComplete, saveScore, lang } = usePrefs();
  const idx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const done = progress.completed.includes(lesson.id);
  const Icon = ICONS[lesson.icon] ?? ICONS["Smartphone"] ?? Smartphone;
  const readText = `${t(lesson.title)}. ${t(lesson.intro)} ${lesson.steps.map((s, i) => `${t("Step")} ${i + 1}: ${t(s.title)}. ${t(s.text)}`).join(" ")}`;

  return (
    <article className="mx-auto max-w-7xl px-5 py-12">
      <Link to="/learn" className="inline-flex items-center gap-2 text-lg font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-5 w-5" />{t("All lessons")}</Link>

      <header className="mt-6 flex flex-wrap items-start gap-6">
        <span className={`grid h-20 w-20 shrink-0 place-items-center rounded-3xl ${toneClass[lesson.tone]}`}><Icon className="h-10 w-10" /></span>
        <div className="flex-1">
          <p className="font-bold text-muted-foreground">{t("Lesson {number} of {total}", { number: idx + 1, total: LESSONS.length })}</p>
          <h1 className="text-4xl font-bold sm:text-5xl">{t(lesson.title)}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {done ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-4 py-2 font-bold text-success"><CheckCircle2 className="h-5 w-5" />{t("Completed")}</span>
            ) : (
              <span className="rounded-full bg-secondary px-4 py-2 font-bold text-muted-foreground">{t("Not completed yet")}</span>
            )}
            <SpeakButton text={readText} />
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed">{t(lesson.intro)}</p>
          <ol className="mt-8 space-y-4">
            {lesson.steps.map((s, i) => (
              <li key={i} className="flex gap-5 rounded-3xl border border-border bg-card p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary font-display text-xl font-bold text-primary-foreground">{i + 1}</span>
                <div><p className="text-xl font-bold">{t(s.title)}</p><p className="mt-1 text-lg text-muted-foreground">{t(s.text)}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex gap-3 rounded-3xl bg-orange-soft p-5 text-lg"><Lightbulb className="h-6 w-6 shrink-0 text-accent" /> <span><strong>{t("Helpful tip:")}</strong> {t(lesson.tip)}</span></p>
          <LessonVideo key={lesson.id} lesson={localize(lesson, lang)} />
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-4 text-center font-display text-2xl font-bold">{t("Try it yourself")}</p>
          <Demo key={lesson.id} kind={lesson.demo} />
        </div>
      </div>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-3xl font-bold">{t("Quick quiz")}</h2>
        <p className="mt-1 text-lg text-muted-foreground">{t("Three simple questions. Finishing the quiz completes this lesson.")}</p>
        <div className="mt-5">
          <Quiz
            key={lesson.id}
            questions={lesson.quiz}
            onFinish={(score) => {
              saveScore(lesson.id, score);
              if (!done) { markComplete(lesson.id); toast.success(t("Lesson completed! Well done 🎉")); }
            }}
          />
        </div>
        {!done && (
          <Button variant="soft" size="xl" className="mt-5" onClick={() => { markComplete(lesson.id); toast.success(t("Lesson marked as complete 🎉")); }}>
            <CheckCircle2 />{t("Mark lesson as complete")}</Button>
        )}
      </section>

      <nav className="mt-14 flex flex-wrap justify-between gap-4 border-t border-border pt-8" aria-label={t("Lesson navigation")}>
        {prev ? (
          <Button asChild variant="soft" size="xl"><Link to="/learn/$lessonId" params={{ lessonId: prev.id }}><ArrowLeft /> {t(prev.title)}</Link></Button>
        ) : <span />}
        {next ? (
          <Button asChild variant="hero" size="xl"><Link to="/learn/$lessonId" params={{ lessonId: next.id }}>{t(next.title)} <ArrowRight /></Link></Button>
        ) : (
          <Button asChild variant="teal" size="xl"><Link to="/dashboard">{t("See my progress")}<ArrowRight /></Link></Button>
        )}
      </nav>
    </article>
  );
}
