import Image from "next/image";
import { site, socialLinks } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-content flex-col items-center gap-16 px-6 pb-24 pt-32 md:flex-row md:items-start md:pt-40 lg:gap-20"
    >
      <Reveal className="flex-1">
        <div className="space-y-6">
          <div>
            <h1 className="text-balance font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {site.name}
            </h1>
            <p className="mt-4 text-balance text-xl font-medium text-accent">
              {site.title}
            </p>
          </div>

          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted">
            {site.tagline}
          </p>

          <p className="font-mono text-xs uppercase tracking-widest text-subtle">
            {site.location}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="#projects" variant="primary" size="md">
              View Projects
            </Button>
            <Button href="#contact" variant="secondary" size="md">
              Get in Touch
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-2">
            <IconLink href={socialLinks.github} icon="Github" label="GitHub" />
            <IconLink
              href={socialLinks.telegram}
              icon="Send"
              label="Telegram"
            />
            <IconLink href={socialLinks.email} icon="Mail" label="Email" />
          </div>
        </div>
      </Reveal>

      <Reveal
        className="flex shrink-0 flex-col items-center gap-6 md:relative md:flex-1"
        delay={120}
      >
        <div className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-surface/50 px-4 py-2 font-mono text-xs font-medium text-foreground md:absolute md:bottom-full md:left-1/2 md:mb-2 md:-translate-x-1/2">
          <span
            className="relative flex h-2.5 w-2.5 items-center justify-center"
            aria-hidden="true"
          >
            <span className="absolute h-2.5 w-2.5 rounded-full bg-accent/25" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Available for work
        </div>

        <div className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-96 md:w-96">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-feature shape-smooth border border-border bg-surface shadow-card">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
            <Image
              src="/images/moeid.png"
              alt={`Portrait of ${site.name}`}
              fill
              sizes="512px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
