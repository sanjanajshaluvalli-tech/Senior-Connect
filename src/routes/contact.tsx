import { useT } from "@/lib/prefs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, PartyPopper, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact & Feedback – Senior Connect" },
      { name: "description", content: "Tell us how Senior Connect helped you and get in touch with the project team." },
      { property: "og:title", content: "Contact & Feedback – Senior Connect" },
      { property: "og:description", content: "Share feedback with the Senior Connect team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const t = useT();
  const [rating, setRating] = useState(0);
  const [easy, setEasy] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (!supabase) {
        setError("Supabase connection is not configured. Please check the .env file.");
        return;
      }
      const { error } = await supabase.from("feedback").insert({
        name: name.trim() || null,
        rating,
        ease_of_use: easy,
        message: msg.trim() || null,
      });

      if (error) {
        throw error;
      }

      setSent(true);
    } catch (err) {
      console.error("Feedback submission failed:", err);
      setError("Sorry, your feedback could not be submitted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <PageHeading
        eyebrow={t("Contact & feedback")}
        title={t("We'd love to hear from you")}
        sub={t("Your thoughts help us make learning easier for everyone.")}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center page-enter">
              <PartyPopper className="mx-auto h-16 w-16 text-accent" />
              <p className="mt-4 font-display text-3xl font-bold">
                {t("Thank you")}{name ? `, ${name}` : ""}!
              </p>
              <p className="mt-2 text-lg text-muted-foreground">
                {t("Your feedback has been submitted successfully.")}
              </p>
              <Button
                variant="soft"
                size="xl"
                className="mt-6"
                onClick={() => {
                  setSent(false);
                  setRating(0);
                  setEasy(null);
                  setName("");
                  setMsg("");
                  setError("");
                }}
              >
                {t("Send more feedback")}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <label className="block text-lg font-bold">
                {t("Your name (optional)")}
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-input bg-background px-4 text-lg focus:border-teal"
                />
              </label>

              <fieldset>
                <legend className="text-lg font-bold">
                  {t("How much did you enjoy it?")}
                </legend>
                <div className="mt-2 flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setRating(n)}
                      aria-label={t("{number} stars", { number: n })}
                      aria-pressed={rating === n}
                      className="p-1"
                    >
                      <Star
                        className={cn(
                          "h-11 w-11 transition",
                          n <= rating
                            ? "fill-accent text-accent"
                            : "text-border"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-lg font-bold">
                  {t("Was the website easy to use?")}
                </legend>
                <div className="mt-2 flex flex-wrap gap-3">
                  {["Very easy", "Okay", "A bit hard"].map((o) => (
                    <button
                      type="button"
                      key={o}
                      onClick={() => setEasy(o)}
                      aria-pressed={easy === o}
                      className={cn(
                        "rounded-full border-2 px-5 py-3 text-lg font-bold",
                        easy === o
                          ? "border-teal bg-teal-soft"
                          : "border-border"
                      )}
                    >
                      {t(o)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="block text-lg font-bold">
                {t("What should we add or improve?")}
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-2xl border-2 border-input bg-background p-4 text-lg focus:border-teal"
                />
              </label>

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="hero"
                size="xl"
                disabled={!rating || submitting}
              >
                {submitting ? "Submitting..." : t("Send feedback")}
              </Button>

              {!rating && (
                <p className="text-muted-foreground">
                  {t("Please choose a star rating first.")}
                </p>
              )}
            </form>
          )}
        </div>

        <aside className="space-y-4">
          {[
            { i: Mail, t: "Email", d: "hello@seniorconnect.example" },
            { i: Phone, t: "Phone", d: "+91 00000 00000" },
            {
              i: MapPin,
              t: "Address",
              d: "Department of Computer Science, Your College, Bengaluru",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="flex min-w-0 gap-4 rounded-3xl bg-secondary p-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-card text-teal">
                <c.i />
              </span>
              <div className="min-w-0">
                <p className="font-bold">{t(c.t)}</p>
                <p className="break-words text-lg text-muted-foreground">
                  {t(c.d)}
                </p>
              </div>
            </div>
          ))}
          <p className="text-sm text-muted-foreground">
            {t("Contact details are placeholders.")}
          </p>
        </aside>
      </div>
    </section>
  );
}