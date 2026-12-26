import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/components/page-shell";
import { work } from "@/content/profile";

const description =
  "Research and writing by Chiamaka Onuegbu: a peer-reviewed paper on kunun-zaki, a study of Staphylococcus in ground Egusi, a bibliometric analysis of probiotic research, and essays.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work & Publications — Chiamaka Onuegbu" },
      { name: "description", content: description },
      { property: "og:title", content: "Work & Publications — Chiamaka Onuegbu" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <PageShell
      number="04"
      label="Work"
      title="Research, publication and writing."
      lede="Studies of Nigerian foods and fermented drinks, and essays on the side."
    >
      <ol>
        {work.map((item, i) => {
          const links: readonly { label: string; href: string }[] = item.links;
          return (
            <li
              key={item.title}
              className="grid gap-3 border-b border-border py-10 first:pt-0 last:border-b-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10"
            >
              <p className="eyebrow pt-1.5">
                <span className="text-highlight">{String(i + 1).padStart(2, "0")}</span> · {item.kind}
              </p>
              <div className="min-w-0">
                <h2 className="text-2xl sm:text-3xl">{item.title}</h2>
                <p className="mt-2 text-base italic text-muted-foreground">{item.meta}</p>
                <p className="mt-4 max-w-2xl">{item.summary}</p>
                {links.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noreferrer" className="ink-link inline-flex items-center gap-1">
                          {l.label} <ArrowUpRight className="size-4" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </PageShell>
  );
}
