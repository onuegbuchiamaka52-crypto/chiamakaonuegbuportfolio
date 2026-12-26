import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell, Section } from "@/components/page-shell";
import { availability, profile } from "@/content/profile";

const description =
  "Contact Chiamaka Onuegbu by email, LinkedIn or Substack about research collaborations, internships, workshops and job opportunities.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "Contact — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { label: "LinkedIn", text: "Connect with me", href: profile.links.linkedin },
  { label: "Substack", text: "Read my essays and articles", href: profile.links.substack },
  { label: "CV", text: "Download my CV (PDF)", href: profile.cvUrl },
];

function ContactPage() {
  return (
    <PageShell
      number="06"
      label="Contact"
      title="Let's correspond."
      lede="The quickest way to reach me is by email."
    >
      <Section label="Email">
        <a href={`mailto:${profile.email}`} className="ink-link text-2xl break-all sm:text-4xl">
          {profile.email}
        </a>
      </Section>

      <Section label="Elsewhere">
        <ul>
          {channels.map((c) => (
            <li key={c.label} className="border-b border-border first:[&>a]:pt-0 last:border-b-0">
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4 transition-colors hover:text-primary"
              >
                <span className="min-w-0">
                  <span className="eyebrow block">{c.label}</span>
                  <span className="mt-1 block text-2xl">{c.text}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Write to me about">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xl italic">
          {availability.items.map((i) => (
            <li key={i.name}>{i.name}</li>
          ))}
        </ul>
      </Section>

      <Section label="Based in">
        <p className="text-2xl">{profile.location}</p>
      </Section>
    </PageShell>
  );
}
