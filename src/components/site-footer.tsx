import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-foreground/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="eyebrow">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <ul className="eyebrow flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="hover:text-foreground" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={profile.links.substack} target="_blank" rel="noreferrer">
              Substack
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
