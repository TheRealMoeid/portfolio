import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", align === "center" && "text-center")}>
      {index && (
        <div
          className={cn(
            "mb-3 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="font-mono text-[14px] leading-[1.25rem] text-accent">
            {index}
          </span>
          <span className="h-px w-8 bg-border" />
        </div>
      )}
      <h2 className="text-balance font-display text-[clamp(32px,0.762vw_+_29.03px,40px)] font-semibold leading-[2.25rem] tracking-tight text-foreground sm:leading-[2.5rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 max-w-xl text-pretty text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
