import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface IconLinkProps {
  href: string;
  icon: string;
  label: string;
  className?: string;
}

export function IconLink({ href, icon, label, className }: IconLinkProps) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon];

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-base ease-standard hover:text-accent",
        className
      )}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}
      {label}
    </a>
  );
}
