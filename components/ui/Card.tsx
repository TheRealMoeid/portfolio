import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Enables hover/focus elevation for cards that contain an interactive action. */
  interactive?: boolean;
}

export function Card({
  className,
  children,
  interactive = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card shape-smooth border border-border bg-surface shadow-card",
        interactive &&
          "group transition-[transform,background-color,border-color,box-shadow] duration-base ease-standard motion-safe:hover:-translate-y-[2px] hover:border-border-strong hover:bg-surface-raised hover:shadow-card-hover focus-within:border-border-strong focus-within:bg-surface-raised focus-within:shadow-card-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
