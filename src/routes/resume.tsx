import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { PageShell, Section } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { certifications, education, experience, profile, work } from "@/content/profile";

const description =
  "Résumé of Chiamaka Onuegbu: B.Sc. Microbiology (University of Port Harcourt), laboratory internship, research experience, publication and certifications.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Résumé & Experience — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "Résumé & Experience — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const publication = work[0];

  return (
    <PageShell
      number="02"
      label="Résumé / CV"
      title="Education, experience and training."
      lede="A short record of where I have studied and worked. The full CV is available to download."
    >
      <div className="mb-10">
        <Button asChild size="lg" className="font-sans">
          <a href={profile.cvUrl} target="_blank" rel="noreferrer">
            <Download aria-hidden /> Download CV (PDF)
          </a>
        </Button>
      </div>

      <Section label="Education">
        {education.map((e) => (
          <div key={e.degree}>
            <p className="eyebrow">{e.period}</p>
            <h3 className="mt-2 text-2xl sm:text-3xl">{e.degree}</h3>
            <p className="mt-1 italic">{e.school}</p>
            <p className="mt-3 text-muted-foreground">{e.detail}</p>
            <p className="mt-3">
              <span className="eyebrow mr-2">Relevant coursework</span>
              {e.coursework.join(" · ")}
            </p>
          </div>
        ))}
      </Section>

      <Section label="Experience">
        <ol className="space-y-10">
          {experience.map((x) => (
            <li key={x.role}>
              <p className="eyebrow">{x.period}</p>
              <h3 className="mt-2 text-2xl sm:text-3xl">{x.role}</h3>
              <p className="mt-1 italic">{x.place}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 marker:text-highlight">
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Publication">
        <h3 className="text-2xl">{publication.title}</h3>
        <p className="mt-2 text-muted-foreground">{publication.meta}</p>
      </Section>

      <Section label="Certifications and training">
        <ul>
          {certifications.map((c) => (
            <li key={c.name} className="border-b border-border py-4 first:pt-0 last:border-b-0">
              <p className="eyebrow">{c.date}</p>
              <h3 className="mt-1 text-xl">{c.name}</h3>
              <p className="italic text-muted-foreground">{c.issuer}</p>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
