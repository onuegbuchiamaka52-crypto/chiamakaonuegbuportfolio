import type { ReactNode } from "react";

export function PageShell({
  number,
  label,
  title,
  lede,
  children,
}: {
  number: string;
  label: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="border-b border-border py-12 sm:py-16">
        <p className="eyebrow">
          <span className="text-highlight">§ {number}</span> · {label}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl text-primary sm:text-6xl">{title}</h1>
        {lede ? <p className="mt-6 max-w-2xl text-xl italic text-muted-foreground">{lede}</p> : null}
      </header>
      <div className="py-10 sm:py-14">{children}</div>
    </article>
  );
}

/** A journal-style row: small label in the margin, content beside it. */
export function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-border py-10 first:pt-0 last:border-b-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
      <h2 className="eyebrow pt-1.5 text-highlight">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
