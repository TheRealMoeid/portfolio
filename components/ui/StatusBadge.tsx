import { Project } from "@/types";
import { cn } from "@/lib/utils";

const dotColor: Record<Project["status"], string> = {
  Completed: "bg-accent",
  "In progress": "bg-sky-400",
  "Actively in development": "bg-green-500",
  "Local demo available": "bg-muted",
};

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[13px] leading-[1rem] text-muted">
      <span
        className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotColor[status])}
      />
      {status}
    </span>
  );
}
