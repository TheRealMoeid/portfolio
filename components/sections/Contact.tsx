import { contactLinks } from "@/data/contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const primary = contactLinks.filter((link) => link.variant === "primary");
  const secondary = contactLinks.filter(
    (link) => link.variant === "secondary"
  );

  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-24">
      <Reveal>
        <SectionHeading
          title="Contact"
          description="Have a project or opportunity in mind? Let's talk."
          align="center"
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="mx-auto max-w-lg rounded-card shape-smooth border border-border bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-col gap-3">
            {primary.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                variant="primary"
                className="w-full"
              >
                {link.label}
              </Button>
            ))}

            <div className="flex flex-wrap gap-3">
              {secondary.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  variant="secondary"
                  className="grow basis-32"
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
