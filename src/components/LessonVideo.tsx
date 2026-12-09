import { useState } from "react";
import { Video, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefs, useT } from "@/lib/prefs";
import { TUTORIAL_MEDIA } from "@/lib/tutorials";
import type { Lesson } from "@/lib/lessons";

export function LessonVideo({ lesson }: { lesson: Lesson }) {
  const t = useT();
  const { lang } = usePrefs();
  const [step, setStep] = useState(0);
  const [replay, setReplay] = useState(0);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const current = lesson.steps[step];
  if (!current) return null;
  const media = TUTORIAL_MEDIA[lesson.id]?.[step];
  return (
    <section className="mt-10" aria-label={t("Video demonstrations")}>
      <h2 className="text-3xl font-bold">{t("Video demonstrations")}</h2>
      <p className="mt-2 text-lg text-muted-foreground">{t("Short demonstrations for each step")}</p>
      <label className="mt-5 block text-lg font-bold" htmlFor="tutorial-step">{t("Choose a step")}</label>
      <select id="tutorial-step" value={step} onChange={event => setStep(Number(event.target.value))} className="mt-2 min-h-14 w-full rounded-2xl border-2 border-border bg-card p-3 text-lg">
        {lesson.steps.map((item, index) => <option key={index} value={index}>{index + 1}. {item.title}</option>)}
      </select>
      <h3 className="mt-5 text-2xl font-bold">{current.title}</h3>
      {media && failedSrc !== media.src ? (
        <>
          <video key={`${step}-${replay}-${lang}`} controls playsInline preload="metadata" onError={() => setFailedSrc(media.src)} className="mt-4 aspect-video w-full rounded-2xl bg-primary" aria-label={`${lesson.title}: ${current.title}`}>
            <source src={media.src} type="video/mp4" />
            {Object.entries(media.captions ?? {}).map(([language, src]) => <track key={language} kind="subtitles" src={src} srcLang={language} label={language === "kn" ? "ಕನ್ನಡ" : language === "ml" ? "മലയാളം" : "English"} default={language === lang} />)}
            {t("Your browser cannot play this video.")}
          </video>
          <Button variant="soft" size="xl" className="mt-3" onClick={() => setReplay(value => value + 1)}><RotateCcw />{t("Replay video")}</Button>
        </>
      ) : (
        <div className="mt-4 flex min-h-52 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border bg-secondary p-6 text-center" role="status">
          <Video className="h-12 w-12 text-teal" aria-hidden="true" />
          <p className="text-xl font-bold">{t(media ? "This video could not be loaded." : "Video not yet available for this step")}</p>
          <p className="text-lg text-muted-foreground">{t("You can follow the instructions and use the practice screen below.")}</p>
        </div>
      )}
      <p className="mt-4 text-xl leading-relaxed">{current.text}</p>
    </section>
  );
}