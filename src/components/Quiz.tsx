import { useT } from "@/lib/prefs";
import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle, Trophy } from "lucide-react";
import type { QuizQ } from "@/lib/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Quiz({ questions, onFinish }: { questions: QuizQ[]; onFinish: (score: number) => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = questions[i];
  if (!q) return null;

  if (done)
    return (
      <div className="rounded-3xl bg-teal-soft p-8 text-center page-enter">
        <Trophy className="mx-auto h-14 w-14 text-accent" />
        <p className="mt-3 font-display text-3xl font-bold">{t("You scored {score} / {total}", { score, total: questions.length })}</p>
        <p className="mt-2 text-lg">{score === questions.length ? t("Wonderful! A perfect score.") : t("Well done! Every try makes you stronger.")}</p>
        <Button variant="soft" size="xl" className="mt-5" onClick={() => { setI(0); setPicked(null); setScore(0); setDone(false); }}>
          <RotateCcw />{t("Try again")}</Button>
      </div>
    );

  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <p className="text-base font-bold text-muted-foreground">{t("Question {number} of {total}", { number: i + 1, total: questions.length })}</p>
      <p className="mt-2 font-display text-2xl font-bold">{t(q.q)}</p>
      <div className="mt-5 grid gap-3">
        {q.options.map((o, idx) => {
          const state = picked === null ? "idle" : idx === q.answer ? "right" : idx === picked ? "wrong" : "idle";
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => { setPicked(idx); if (idx === q.answer) setScore((s) => s + 1); }}
              className={cn(
                "flex items-center justify-between rounded-2xl border-2 px-5 py-4 text-left text-lg font-bold transition",
                state === "idle" && "border-border hover:border-teal hover:bg-teal-soft",
                state === "right" && "border-success bg-success/10",
                state === "wrong" && "border-destructive bg-destructive/10",
              )}
            >
              {t(o)}
              {state === "right" && <CheckCircle2 className="h-6 w-6 text-success" />}
              {state === "wrong" && <XCircle className="h-6 w-6 text-destructive" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-5 page-enter">
          <p className={cn("rounded-2xl p-4 text-lg", picked === q.answer ? "bg-success/10" : "bg-destructive/10")}>
            <strong>{picked === q.answer ? t("Correct! ") : t("Not quite. ")}</strong>{t(q.why)}
          </p>
          <Button
            variant="navy"
            size="xl"
            className="mt-4"
            onClick={() => {
              if (i + 1 < questions.length) { setI(i + 1); setPicked(null); }
              else { setDone(true); onFinish(score); }
            }}
          >
            {i + 1 < questions.length ? t("Next question") : t("See my score")}
          </Button>
        </div>
      )}
    </div>
  );
}
