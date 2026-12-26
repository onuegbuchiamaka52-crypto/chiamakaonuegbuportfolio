import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell, Section } from "@/components/page-shell";
import { about, profile, services } from "@/content/profile";

const description =
  "About Chiamaka Onuegbu: microbiology graduate of the University of Port Harcourt interested in food microbiology, biotechnology and process optimization.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "About — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell number="01" label="About me" title="A microbiologist curious about the food we keep." lede={profile.tagline}>
      <Section label="Biography">
        <div className="max-w-2xl space-y-5">
          {about.paragraphs.map((p, i) => (
            <p
              key={p}
              className={
                i === 0
                  ? "first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-primary"
                  : undefined
              }
            >
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section label="At a glance">
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {about.facts.map((f) => (
            <div key={f.label} className="border-b border-border py-3">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-1 text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="Research interests">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-2xl italic">
          {profile.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Section>

      <Section label="What I do">
        <ul>
          {services.map((s) => (
            <li key={s.name} className="border-b border-border py-4 first:pt-0 last:border-b-0">
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-1 text-muted-foreground">{s.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link to="/contact" className="ink-link">
            Work with me
          </Link>
        </p>
      </Section>
    </PageShell>
  );
}
