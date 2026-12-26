import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageShell, Section } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { availability, services } from "@/content/profile";

const description =
  "Chiamaka Onuegbu is open to research collaborations, internships, workshops and job opportunities in microbiology, biotechnology and process optimization.";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "Open to Opportunities — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "Open to Opportunities — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OpportunitiesPage,
});

function OpportunitiesPage() {
  return (
    <PageShell
      number="05"
      label="Availability"
      title="Currently open to new opportunities."
      lede="I welcome research collaborations, internships, workshops and job offers."
    >
      <Section label="Available for">
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {availability.items.map((item) => (
            <li key={item.name} className="border-b border-border py-5">
              <p className="eyebrow inline-flex items-center gap-2 text-highlight">
                <span className="size-1.5 rounded-full bg-highlight" aria-hidden /> Open
              </p>
              <h3 className="mt-2 text-2xl">{item.name}</h3>
              <p className="mt-1 text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="I can help with">
        <ul>
          {services.map((s) => (
            <li key={s.name} className="border-b border-border py-4 first:pt-0 last:border-b-0">
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-1 text-muted-foreground">{s.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-10 bg-primary px-6 py-10 text-primary-foreground sm:px-10">
        <h2 className="text-3xl sm:text-4xl">Have something in mind?</h2>
        <p className="mt-3 max-w-xl">Tell me about your project, role or event and I will reply as soon as I can.</p>
        <Button asChild size="lg" variant="secondary" className="mt-6 font-sans">
          <Link to="/contact">
            Contact me <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </PageShell>
  );
}
