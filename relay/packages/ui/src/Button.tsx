import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "accent" | "secondary-on-dark";

const styles: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-pressed disabled:bg-border-subtle disabled:text-ink-muted",
  secondary: "border-[1.5px] border-ink text-ink hover:bg-surface",
  ghost: "text-link hover:bg-primary-tint",
  accent: "bg-accent text-ink hover:brightness-95",
  "secondary-on-dark": "border-[1.5px] border-on-inverse-muted text-on-inverse hover:bg-inverse-raised",
};

/** Matches the "Button" component in Figma. Height 52, radius 12. */
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`text-button inline-flex h-[52px] w-full items-center justify-center rounded-xl px-6 transition-colors disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
