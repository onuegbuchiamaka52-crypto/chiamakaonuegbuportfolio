import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="eyebrow text-primary-foreground/80">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <ul className="eyebrow flex flex-wrap text-primary-foreground/80 gap-x-6 gap-y-2">
          <li>
            <a className="hover:text-highlight-soft" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="hover:text-highlight-soft" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-highlight-soft" href={profile.links.substack} target="_blank" rel="noreferrer">
              Substack
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
