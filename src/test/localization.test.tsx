import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PrefsProvider, usePrefs } from "@/lib/prefs";
import { LANGUAGES, localize, translate, validLang } from "@/lib/translations";
import { LESSONS } from "@/lib/lessons";
import { Demo } from "@/components/demos";
import { Quiz } from "@/components/Quiz";
import { LessonVideo } from "@/components/LessonVideo";

afterEach(() => { cleanup(); localStorage.clear(); });

function PracticeHarness() {
  const { lang, setLang, progress, saveScore, markComplete } = usePrefs();
  const lesson = LESSONS[0];
  if (!lesson) return null;
  return <>
    <select aria-label="test-language" value={lang} onChange={event => setLang(validLang(event.target.value))}>
      {LANGUAGES.map(language => <option key={language.value} value={language.value}>{language.label}</option>)}
    </select>
    <Demo kind="whatsapp" />
    <Quiz questions={lesson.quiz} onFinish={score => { saveScore(lesson.id, score); markComplete(lesson.id); }} />
    <LessonVideo lesson={localize(lesson, lang)} />
    <output data-testid="saved-progress">{JSON.stringify(progress)}</output>
  </>;
}

describe("Multilingual lesson behavior", () => {
  it("supports English, Kannada, Hindi and Malayalam and rejects invalid languages", () => {
    expect(LANGUAGES.map(language => language.value)).toEqual(["en", "kn", "hi", "ml"]);
    expect(validLang("kn")).toBe("kn");
    expect(validLang("ml")).toBe("ml");
    expect(validLang("hi")).toBe("hi");
    expect(validLang("fr")).toBe("en");
    expect(validLang(null)).toBe("en");
  });

  it("interpolates numeric scores and user input without translating user input", () => {
    for (const lang of ["en", "kn", "ml"] as const) {
      const result = translate("You scored {score} / {total}", lang, { score: 2, total: 3 });
      expect(result).toContain("2");
      expect(result).toContain("3");
      expect(result).not.toContain("{score}");
      expect(translate('Results for "{query}"', lang, { query: "My personal query" })).toContain("My personal query");
    }
  });

  it("keeps lesson identities and quiz answer indexes unchanged in both translated languages", () => {
    for (const lang of ["kn", "ml"] as const) {
      const localized = localize(LESSONS, lang);
      expect(localized.map(lesson => [lesson.id, lesson.icon, lesson.tone, lesson.demo, lesson.quiz.map(question => question.answer)]))
        .toEqual(LESSONS.map(lesson => [lesson.id, lesson.icon, lesson.tone, lesson.demo, lesson.quiz.map(question => question.answer)]));
    }
  });

  it("preserves typed messages, answered quizzes and selected tutorial steps when switching languages", async () => {
    render(<PrefsProvider><PracticeHarness /></PrefsProvider>);
    const lesson = LESSONS[0];
    const first = lesson?.quiz[0];
    if (!lesson || !first) throw new Error("Missing test lesson");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Hello family" } });
    const firstAnswer = first.options[first.answer];
    if (!firstAnswer) throw new Error("Missing answer");
    fireEvent.click(screen.getByRole("button", { name: firstAnswer }));
    fireEvent.change(document.getElementById("tutorial-step") as HTMLSelectElement, { target: { value: "2" } });
    fireEvent.change(screen.getByLabelText("test-language"), { target: { value: "kn" } });
    expect(screen.getByRole("textbox")).toHaveValue("Hello family");
    expect(document.getElementById("tutorial-step")).toHaveValue("2");
    expect(screen.getByRole("button", { name: translate(firstAnswer, "kn") })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("test-language"), { target: { value: "ml" } });
    for (let i = 0; i < lesson.quiz.length; i++) {
      const question = lesson.quiz[i];
      if (!question) throw new Error("Missing question");
      if (i > 0) {
        const answer = question.options[question.answer];
        if (!answer) throw new Error("Missing answer");
        fireEvent.click(screen.getByRole("button", { name: translate(answer, "ml") }));
      }
      fireEvent.click(screen.getByRole("button", { name: translate(i + 1 < lesson.quiz.length ? "Next question" : "See my score", "ml") }));
    }
    await waitFor(() => {
      const saved = JSON.parse(localStorage.getItem("senior-connect-v1") ?? "{}");
      expect(saved.lang).toBe("ml");
      expect(saved.progress.completed).toEqual(["smartphone-basics"]);
      expect(saved.progress.scores["smartphone-basics"]).toBe(3);
    });
    cleanup();
    render(<PrefsProvider><PracticeHarness /></PrefsProvider>);
    await waitFor(() => expect(screen.getByLabelText("test-language")).toHaveValue("ml"));
    expect(JSON.parse(screen.getByTestId("saved-progress").textContent ?? "{}").scores["smartphone-basics"]).toBe(3);
  });
});