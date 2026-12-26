import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-content grid-cols-1 justify-items-center gap-16 px-6 pb-24 pt-32 md:grid-cols-2 md:items-start md:justify-items-stretch md:gap-8 md:pt-40"
    >
      <Reveal>
        <div className="space-y-6">
          <div>
            <h1 className="text-balance font-display text-[clamp(52px,2.286vw_+_43.086px,76px)] font-bold leading-none tracking-tight text-foreground">
              {site.name}
            </h1>
            <p className="mt-4 text-balance text-[clamp(24px,0.381vw_+_22.514px,28px)] font-medium leading-[1.75rem] text-accent">
              {site.title}
            </p>
          </div>

          <p className="max-w-lg text-pretty text-[18px] leading-relaxed text-muted md:text-[19px]">
            {site.tagline}
          </p>

          <p className="font-mono text-[13px] uppercase leading-[1rem] tracking-widest text-subtle">
            {site.location}.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="#projects" variant="primary" size="md">
              View Projects
            </Button>
            <Button href="#contact" variant="secondary" size="md">
              Get in Touch
            </Button>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72 md:mr-0 md:ml-auto md:aspect-square md:h-auto md:w-full md:max-w-[24rem]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-feature shape-smooth border border-border bg-surface shadow-card">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
            <Image
              src="/images/moeid.png"
              alt={`Portrait of ${site.name}`}
              fill
              sizes="(min-width: 901px) 408px, (min-width: 768px) calc((100vw - 85px) / 2), (min-width: 640px) 306px, 238px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
