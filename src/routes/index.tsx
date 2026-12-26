import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems } from "@/components/site-nav";
import { availability, profile, work } from "@/content/profile";

const description =
  "Chiamaka Onuegbu is a microbiology graduate of the University of Port Harcourt working in food microbiology, biotechnology and industrial process optimization.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chiamaka Onuegbu — Microbiologist, Food Microbiology & Biotechnology" },
      { name: "description", content: description },
      { property: "og:title", content: "Chiamaka Onuegbu — Microbiologist" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const contents: Record<string, string> = {
  "/about": "Who I am and what I study",
  "/resume": "Education, experience and CV",
  "/skills": "Laboratory, data and research skills",
  "/work": "Publication, projects and writing",
  "/opportunities": "What I am available for",
  "/contact": "Email, LinkedIn and Substack",
};

function Index() {
  const publication = work[0];

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <section className="border-b border-primary py-12 sm:py-20">
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-2 text-highlight">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden />
            {availability.status}
          </span>
          <span aria-hidden>·</span>
          <span>{profile.location}</span>
        </p>
        <h1 className="mt-6 text-5xl text-primary sm:text-7xl md:text-8xl">
          Chiamaka <span className="italic text-highlight">Onuegbu</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl italic text-muted-foreground sm:text-2xl">{profile.tagline}</p>

        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-12">
          <div>
            <p className="eyebrow text-highlight">Abstract</p>
            <p className="mt-3 max-w-xl">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="font-sans">
                <Link to="/work">
                  View my work <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary bg-transparent text-primary font-sans">
                <a href={profile.cvUrl} target="_blank" rel="noreferrer">
                  <Download aria-hidden /> Download CV
                </a>
              </Button>
            </div>
          </div>
          <div>
            <p className="eyebrow text-highlight">Keywords</p>
            <ul className="mt-3 space-y-1 italic">
              {profile.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-12 sm:py-16">
        <h2 className="eyebrow text-highlight">Contents</h2>
        <ol className="mt-6">
          {navItems.slice(1).map((item, i) => (
            <li key={item.to} className="border-b border-border last:border-b-0">
              <Link
                to={item.to}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-2 py-4 transition-colors hover:text-primary"
              >
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block text-2xl sm:text-3xl">{item.label}</span>
                  <span className="block text-base text-muted-foreground">{contents[item.to]}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 self-center text-muted-foreground group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-10 border-b border-border py-12 sm:py-16 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="eyebrow text-highlight">Featured publication</h2>
          <h3 className="mt-4 text-2xl sm:text-3xl">{publication.title}</h3>
          <p className="mt-4 text-base text-muted-foreground">{publication.meta}</p>
          <p className="mt-5">
            <Link to="/work" className="ink-link">
              See all work
            </Link>
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-highlight">Open to</h2>
          <ul className="mt-4">
            {availability.items.map((item) => (
              <li key={item.name} className="border-b border-border py-3 text-xl first:pt-0 last:border-b-0">
                {item.name}
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link to="/contact" className="ink-link">
              Get in touch
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
