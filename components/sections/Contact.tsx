import { contactLinks } from "@/data/contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const primary = contactLinks.filter((link) => link.variant === "primary");
  const secondary = contactLinks.filter(
    (link) => link.variant === "secondary"
  );
  const disabled = contactLinks.filter((link) => link.variant === "disabled");

  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-24">
      <Reveal>
        <SectionHeading
          title="Contact"
          description="Reach out through whichever channel is easiest for you."
          align="center"
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="mx-auto max-w-2xl rounded-card shape-smooth border border-border bg-surface p-6 shadow-card sm:p-8">
          <div className="grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
            {primary.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                variant="primary"
                className="w-full sm:w-auto"
              >
                {link.label}
              </Button>
            ))}
          </div>

          <div className="my-6 h-px bg-border" aria-hidden="true" />

          <div className="grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
            {secondary.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                {link.label}
              </Button>
            ))}
          </div>

          {disabled.length > 0 && (
            <div className="mt-6 flex justify-center">
              {disabled.map((link) => (
                <IconLink
                  key={link.label}
                  href={link.href}
                  icon={link.icon}
                  label={link.label}
                  disabled
                  className="justify-center"
                />
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
