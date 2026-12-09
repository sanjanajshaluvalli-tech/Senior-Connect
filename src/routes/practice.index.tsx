import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { PageHeading } from "@/components/site";
import { GUIDED, isLevelUnlocked, LEVEL_NAMES } from "@/lib/guided";
import { usePrefs, useT } from "@/lib/prefs";

export const Route = createFileRoute("/practice/")({
  head: () => ({
    meta: [
      { title: "Step-by-step phone practice – Senior Connect" },
      { name: "description", content: "Learn a smartphone from zero on a safe practice phone, one step at a time." },
      { property: "og:title", content: "Step-by-step phone practice – Senior Connect" },
      { property: "og:description", content: "Learn a smartphone from zero on a safe practice phone, one step at a time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PracticeList,
});

function PracticeList() {
  const t = useT();
  const { progress } = usePrefs();
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <PageHeading eyebrow={t("Step-by-step")} title={t("Learn your phone from the very beginning")} sub={t("Practise on a safe pretend phone. The right place to tap glows. Nothing you do here can harm a real phone.")} />
      {([1, 2, 3] as const).map((level) => {
        const open = isLevelUnlocked(level, progress.guided);
        return (
          <section key={level} className="mt-12">
            <h2 className="flex items-center gap-3 text-3xl font-bold">{!open && <Lock className="h-7 w-7 text-muted-foreground" />}{t(LEVEL_NAMES[level])}</h2>
            {!open && <p className="mt-2 text-lg text-muted-foreground">{t("Finish all lessons in the level before to open this level.")}</p>}
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDED.filter((g) => g.level === level).map((g) => {
                const done = progress.guided.includes(g.id);
                const inner = (
                  <>
                    <p className="flex items-center gap-2 text-xl font-bold">{done ? <CheckCircle2 className="h-6 w-6 text-success" /> : <PlayCircle className="h-6 w-6 text-teal" />}{t(g.title)}</p>
                    <p className="mt-2 text-lg text-muted-foreground">{t(g.short)}</p>
                    <p className="mt-3 font-bold text-teal">{done ? t("Completed") : t("{count} steps", { count: g.steps.length })}</p>
                  </>
                );
                return open || done ? (
                  <Link key={g.id} to="/practice/$guidedId" params={{ guidedId: g.id }} className="rounded-3xl border-2 border-border bg-card p-6 transition hover:border-teal">{inner}</Link>
                ) : (
                  <div key={g.id} aria-disabled className="rounded-3xl border-2 border-dashed border-border bg-card p-6 opacity-60">{inner}</div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
