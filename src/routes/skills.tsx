import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/page-shell";
import { skills } from "@/content/profile";

const description =
  "Skills of Chiamaka Onuegbu: food microbiology, laboratory practice, statistical and bibliometric analysis, academic writing and strategy ideation.";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "Skills — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <PageShell
      number="03"
      label="Skills"
      title="Methods and tools I work with."
      lede="From the laboratory bench to the dataset and the written paper."
    >
      <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
        {skills.map((g, i) => (
          <section key={g.group}>
            <p className="eyebrow text-highlight">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 border-b border-primary pb-3 text-3xl text-primary">{g.group}</h2>
            <ul>
              {g.items.map((item) => (
                <li key={item} className="border-b border-border py-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
