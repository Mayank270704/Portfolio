import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "quiet";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (BaseProps & { href: string; external?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | (BaseProps & { href?: undefined; external?: never } & React.ButtonHTMLAttributes<HTMLButtonElement>);

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-lime text-on-accent hover:bg-accent-bright hover:shadow-[var(--shadow-accent)]",
  // Translucent dark glass, so it reads on top of the liquid hero as well as on the ground.
  outline:
    "border border-white/25 bg-void/50 text-fg backdrop-blur-[10px] hover:border-white/60 hover:bg-void/70",
  quiet: "text-fg-muted hover:text-fg",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "px-[30px] py-[18px] text-base",
};

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = cn(
    "group/button inline-flex items-center justify-center gap-2.5 rounded-full font-semibold leading-none transition-[background-color,border-color,color,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-45",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (rest.href !== undefined) {
    const { href, external, ...anchorProps } = rest as BaseProps & {
      href: string;
      external?: boolean;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>;

    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchorProps}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { ...buttonProps } = rest as BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
