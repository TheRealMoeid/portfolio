import { site, socialLinks } from "@/data/site";
import { IconLink } from "@/components/ui/IconLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 pb-24 pt-8 text-sm text-muted sm:flex-row sm:flex-wrap sm:justify-between sm:gap-y-4 sm:pb-8 sm:pr-20">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span>{site.name}</span>
          <span className="font-mono text-xs">
            &copy; {year} {site.name}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <IconLink href={socialLinks.email} icon="Mail" label="Email" />
          <IconLink href={socialLinks.github} icon="Github" label="GitHub" />
          <IconLink href="#" icon="Linkedin" label="LinkedIn" disabled />
        </div>
      </div>
    </footer>
  );
}
