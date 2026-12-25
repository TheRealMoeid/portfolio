import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectIllustration } from "@/components/sections/ProjectIllustrations";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-content px-6 py-32">
      <Reveal>
        <SectionHeading
          index="01"
          title="Selected Projects"
          description="A selection of projects I've built, from Telegram bots and web backends to AI-powered tools and embedded systems."
        />
      </Reveal>

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 80} className="h-full">
            <Card interactive className="flex h-full flex-col">
              <div className="px-2 pt-2">
                <div className="relative aspect-video overflow-hidden rounded-media shape-smooth border border-border bg-surface">
                  <ProjectIllustration
                    illustration={project.illustration}
                    title={project.title}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 pt-5">
                <div>
                  <StatusBadge status={project.status} />
                </div>
                <h3 className="mt-2 text-balance font-display text-lg font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>

                <div className="mt-5 border-t border-border pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent transition-colors duration-fast ease-standard hover:text-accent-hover focus-visible:text-accent-hover"
                  >
                    <Github size={16} aria-hidden="true" />
                    View on GitHub
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-fast ease-standard motion-safe:group-hover/link:translate-x-[2px] motion-safe:group-hover/link:-translate-y-[2px] motion-safe:group-focus-visible/link:translate-x-[2px] motion-safe:group-focus-visible/link:-translate-y-[2px]"
                    />
                  </a>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
