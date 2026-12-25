import { cn } from "@/lib/utils";

export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border border-border px-3 py-1 font-mono text-[13px] leading-[1rem] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
