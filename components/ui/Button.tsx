import {
  AnchorHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "disabled";
type ButtonSize = "sm" | "md";

type ButtonBaseProps = {
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonLinkProps = ButtonBaseProps & {
  variant?: "primary" | "secondary";
  href: string;
} & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;

type ButtonDisabledProps = ButtonBaseProps & {
  variant: "disabled";
  href?: never;
} & Omit<HTMLAttributes<HTMLSpanElement>, "className" | "children">;

export type ButtonProps = ButtonLinkProps | ButtonDisabledProps;

const baseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control shape-smooth text-[16px] font-medium leading-[1.25rem] transition-[transform,background-color,border-color,color] duration-base ease-standard active:translate-y-0";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4",
  md: "min-h-11 px-5",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background motion-safe:hover:-translate-y-px hover:bg-accent-hover active:bg-accent-pressed",
  secondary:
    "border border-border bg-transparent text-foreground motion-safe:hover:-translate-y-px hover:border-border-strong hover:bg-surface-raised active:border-border-strong active:bg-surface-raised",
  disabled:
    "cursor-default select-none border border-border bg-transparent text-subtle",
};

export function Button(props: ButtonProps) {
  if (props.variant === "disabled") {
    const { variant, size = "md", className, children, ...spanProps } = props;

    return (
      <span
        {...spanProps}
        aria-disabled="true"
        className={cn(
          baseClasses,
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
      >
        {children}
      </span>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className,
    children,
    href,
    ...anchorProps
  } = props;

  return (
    <a
      href={href}
      className={cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...anchorProps}
    >
      {children}
    </a>
  );
}
