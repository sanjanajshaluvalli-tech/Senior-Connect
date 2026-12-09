import { useT } from "@/lib/prefs";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Ear, Eye, HandHeart, Languages, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "About the Project – Senior Connect" },
      { name: "description", content: "Why digital literacy matters for elderly citizens, and the goals of the Senior Connect project." },
      { property: "og:title", content: "About Senior Connect" },
      { property: "og:description", content: "A digital literacy portal for elderly citizens." },
    ],
  }),
  component: About,
});

const GOALS = [
  { i: HandHeart, t: "Independence", d: "Help elders use phones without depending on others for every task." },
  { i: ShieldCheck, t: "Safety", d: "Teach how to recognise and avoid scams, fake calls and risky links." },
  { i: Users, t: "Connection", d: "Bring families closer through messaging and video calls." },
  { i: Languages, t: "Inclusion", d: "Support English, Kannada and Malayalam with read-aloud help." },
  { i: Eye, t: "Accessibility", d: "Large text, high contrast and large buttons throughout." },
  { i: Ear, t: "Patience", d: "Simple words, one step at a time, with practice that can't break anything." },
];

function About() {
  const t = useT();
  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <PageHeading eyebrow={t("About the project")} title={t("Digital confidence, for every generation")} sub={t("Senior Connect is a digital literacy portal built as a college project to help senior citizens learn technology in a calm, friendly and safe way.")} />
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-teal-soft p-8">
          <h2 className="text-3xl font-bold">{t("Why it matters")}</h2>
          <p className="mt-4 text-lg">{t("Today, banking, health appointments, pensions and family conversations increasingly happen on a phone. Many elders feel left out — or become targets for scammers — simply because no one took the time to explain things slowly.")}</p>
          <p className="mt-4 text-lg">{t("Digital literacy gives seniors dignity, safety and connection. It lets them pay a bill, see a grandchild's face, or check a doctor's timing on their own.")}</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-3xl font-bold">{t("How we built it")}</h2>
          <ul className="mt-4 space-y-3 text-lg">
            <li>{t("• Practice screens that copy real apps — with only fictional data.")}</li>
            <li>{t("• No accounts, no servers. Progress is saved only in your browser.")}</li>
            <li>{t("• Free browser read-aloud — no paid services.")}</li>
            <li>{t("• Designed with large touch targets and readable fonts.")}</li>
          </ul>
        </div>
      </div>
      <h2 className="mt-14 text-3xl font-bold">{t("Our objectives")}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GOALS.map((g) => (
          <div key={g.t} className="card-hover rounded-3xl border border-border bg-card p-7">
            <g.i className="h-9 w-9 text-accent" />
            <p className="mt-4 text-2xl font-bold">{t(g.t)}</p>
            <p className="mt-1 text-lg text-muted-foreground">{t(g.d)}</p>
          </div>
        ))}
      </div>
      <Button asChild variant="navy" size="xl" className="mt-12"><Link to="/contact">{t("Share your feedback")}</Link></Button>
    </section>
  );
}
