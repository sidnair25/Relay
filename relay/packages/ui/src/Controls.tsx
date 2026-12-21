"use client";

import Link from "next/link";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useId } from "react";
import { Icon, type IconName } from "./Icon";

const control =
  "w-full rounded-[10px] border border-border-field bg-surface px-4 text-body text-ink placeholder:text-ink-muted focus:border-primary focus:outline-2 focus:outline-primary";

function FieldShell({
  label,
  hint,
  error,
  optional,
  id,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-label text-ink">
          {label}
        </label>
        {optional && <span className="text-caption text-ink-muted">Optional</span>}
      </div>
      {children}
      {error ? (
        <p className="text-caption font-medium text-primary-pressed" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="text-caption text-ink-muted">{hint}</p>
      )}
    </div>
  );
}

/** Text input with a persistent label (Figma: Field). */
export function TextField({
  label,
  hint,
  error,
  optional,
  prefix,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; optional?: boolean; prefix?: string }) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional} id={id}>
      <div className="relative">
        {prefix && (
          <span className="text-body-strong pointer-events-none absolute inset-y-0 left-4 flex items-center border-r border-border-subtle pr-3">
            {prefix}
          </span>
        )}
        <input id={id} className={`${control} h-[52px] ${prefix ? "pl-[72px]" : ""}`} aria-invalid={!!error} {...props} />
      </div>
    </FieldShell>
  );
}

/** Dropdown with a persistent label (Figma: Field / Select). */
export function SelectField({
  label,
  hint,
  options,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; options: string[] }) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} id={id}>
      <div className="relative">
        <select id={id} className={`${control} h-[52px] appearance-none pr-12`} {...props}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Icon name="chevron-down" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" />
      </div>
    </FieldShell>
  );
}

export function TextArea({
  label,
  optional,
  maxLength = 300,
  value,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; optional?: boolean; value: string }) {
  const id = useId();
  return (
    <FieldShell label={label} optional={optional} id={id}>
      <textarea id={id} rows={4} maxLength={maxLength} value={value} className={`${control} py-3.5`} {...props} />
      <p className="text-caption text-right text-ink-muted">
        {value.length} / {maxLength}
      </p>
    </FieldShell>
  );
}

/** Selectable pill (Figma: Chip). */
export function Chip({ selected, onClick, children }: { selected: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`text-label h-10 rounded-full border px-4 ${
        selected ? "border-inverse bg-inverse text-on-inverse" : "border-border-field bg-surface text-ink"
      }`}
    >
      {children}
    </button>
  );
}

/** Card with a radio button, for choosing one option (vehicle, help type, role). */
export function RadioCard({
  selected,
  onSelect,
  title,
  description,
  icon,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description?: string;
  icon?: IconName;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex w-full flex-col gap-3 rounded-2xl bg-surface p-4 text-left ${
        selected ? "outline-2 outline-primary" : "outline-1 outline-border-subtle"
      } outline`}
    >
      <span className="flex w-full items-center gap-3.5">
        {icon && <IconTile name={icon} />}
        <span className="flex flex-1 flex-col gap-0.5">
          <span className="text-body-strong">{title}</span>
          {description && <span className="text-caption text-ink-muted">{description}</span>}
        </span>
        <span
          className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
            selected ? "border-primary" : "border-border-field"
          }`}
        >
          {selected && <span className="size-2.5 rounded-full bg-primary" />}
        </span>
      </span>
      {children}
    </button>
  );
}

/** Rounded tile holding an icon (Figma: "Icon tile"). */
export function IconTile({ name, size = 44 }: { name: IconName; size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary-pressed" style={{ width: size, height: size }}>
      <Icon name={name} size={Math.round(size * 0.5)} />
    </span>
  );
}

/** Tappable row linking to another screen (Figma: List row). */
export function ListRow({ href, title, subtitle, icon }: { href: string; title: string; subtitle?: string; icon: IconName }) {
  return (
    <Link href={href} className="flex items-center gap-3.5 rounded-2xl bg-surface py-3.5 pl-4 pr-3">
      <IconTile name={icon} />
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="text-body-strong">{title}</span>
        {subtitle && <span className="text-caption text-ink-muted">{subtitle}</span>}
      </span>
      <Icon name="chevron-right" size={20} className="text-ink-muted" />
    </Link>
  );
}

/** Link styled as a button, for navigation actions. */
export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "accent" | "secondary-on-dark";
  children: ReactNode;
}) {
  const styles = {
    primary: "bg-primary text-white",
    secondary: "border-[1.5px] border-ink text-ink",
    ghost: "text-link",
    accent: "bg-accent text-ink",
    "secondary-on-dark": "border-[1.5px] border-on-inverse-muted text-on-inverse",
  };
  return (
    <Link href={href} className={`text-button inline-flex h-[52px] w-full items-center justify-center rounded-xl px-6 ${styles[variant]}`}>
      {children}
    </Link>
  );
}
