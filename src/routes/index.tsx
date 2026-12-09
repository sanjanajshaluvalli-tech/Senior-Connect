import { Smartphone } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Heart, ShieldCheck, Sparkles } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { ICONS, SpeakButton, toneClass } from "@/components/site";
import { LESSONS } from "@/lib/lessons";
import { usePrefs, useT } from "@/lib/prefs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Senior Connect – Technology Made Simple for Elders" },
      { name: "description", content: "Learn smartphones, WhatsApp, video calls, Google and safe UPI payments with big buttons and simple words." },
      { property: "og:title", content: "Senior Connect – Technology Made Simple" },
      { property: "og:description", content: "Friendly digital lessons and practice for senior citizens." },
    ],
  }),
  component: Index,
});

function Index() {
  const t = useT();
  const { progress } = usePrefs();
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-base font-bold text-teal shadow-soft">
              <Sparkles className="h-5 w-5" />{t("Digital confidence for every generation")}</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl">{t("heroTitle")}</h1>
            <p className="mt-6 max-w-xl text-xl text-muted-foreground">{t("heroSub")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl"><Link to="/learn">{t("start")} <ArrowRight /></Link></Button>
              <Button asChild variant="navy" size="xl"><Link to="/safety"><ShieldCheck /> {t("explore")}</Link></Button>
            </div>
            <SpeakButton className="mt-6" text={`${t("heroTitle")} ${t("heroSub")}`} />
          </div>
          <div className="relative">
            <img src={hero} alt={t("A smiling grandmother using her smartphone in a cosy armchair")} width={1200} height={1200} className="w-full rounded-[2.5rem] shadow-lift" />
            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-lift">
              <CheckCircle2 className="h-8 w-8 text-success" />
              <div><p className="font-bold leading-tight">{t("Lesson complete!")}</p><p className="text-sm text-muted-foreground">{t("Video Calling")}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { n: LESSONS.length, l: "Learning categories", i: BookOpen },
            { n: progress.completed.length, l: "Lessons you've completed", i: CheckCircle2 },
            { n: 1930, l: "Cybercrime helpline to remember", i: ShieldCheck },
          ].map((s) => (
            <div key={s.l} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
              <s.i className="h-8 w-8 text-teal" />
              <p className="mt-4 font-display text-5xl font-bold">{s.n}</p>
              <p className="mt-1 text-lg text-muted-foreground">{t(s.l)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal">{t("Featured lessons")}</p>
            <h2 className="mt-2 text-4xl font-bold">{t("Start with what matters to you")}</h2>
          </div>
          <Link to="/learn" className="text-lg font-bold text-teal hover:underline">{t("See all lessons →")}</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {LESSONS.slice(0, 3).map((l) => {
            const Icon = ICONS[l.icon] ?? ICONS["Smartphone"] ?? Smartphone;
            return (
              <Link key={l.id} to="/learn/$lessonId" params={{ lessonId: l.id }} className="card-hover group rounded-3xl border border-border bg-card p-7">
                <span className={`grid h-16 w-16 place-items-center rounded-2xl ${toneClass[l.tone]}`}><Icon className="h-8 w-8" /></span>
                <h3 className="mt-5 text-2xl font-bold">{t(l.title)}</h3>
                <p className="mt-2 text-lg text-muted-foreground">{t(l.short)}</p>
                <p className="mt-5 font-bold text-teal group-hover:underline">{t("Begin lesson →")}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-5">
        <div className="rounded-[2.5rem] bg-navy p-10 text-primary-foreground sm:p-14">
          <Heart className="h-10 w-10 text-accent" />
          <h2 className="mt-4 max-w-3xl text-4xl font-bold">{t("A warm welcome to you.")}</h2>
          <p className="mt-4 max-w-3xl text-xl opacity-90">{t("It's never too late to learn. Take one small step at a time — there are no wrong buttons here, nothing can break, and you can repeat any lesson as often as you like. We are proud of you for being here.")}</p>
        </div>
      </section>
    </>
  );
}
