import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";

/**
 * Page frame used by every screen: status-bar space, app bar, scrolling content,
 * an optional footer for the main action, and the tab bar.
 */
export function Screen({
  children,
  header,
  footer,
  tabs,
  dark = false,
}: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  tabs?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={`flex min-h-dvh flex-col ${dark ? "bg-inverse text-on-inverse" : "bg-canvas text-ink"}`}>
      <div className="h-[env(safe-area-inset-top)] shrink-0" />
      {header}
      <main className="flex flex-1 flex-col gap-6 px-6 pb-6 pt-2">{children}</main>
      {footer && <div className="sticky bottom-0 flex flex-col gap-3 bg-inherit px-6 pb-6 pt-2">{footer}</div>}
      {tabs}
    </div>
  );
}

/** Matches "App bar" in Figma: Type=Brand (logo + menu) or Type=Back (back + title). */
export function AppBar({
  title,
  backHref,
  partner = false,
  dark = false,
  right,
}: {
  title?: string;
  backHref?: string;
  partner?: boolean;
  dark?: boolean;
  right?: ReactNode;
}) {
  const tone = dark ? "text-on-inverse" : "text-ink";
  if (!backHref) {
    return (
      <header className={`flex h-14 shrink-0 items-center justify-between pl-5 pr-3 ${tone}`}>
        <Logo theme={dark ? "dark" : "light"} partner={partner} size={22} />
        {right ?? (
          <button className="flex size-12 items-center justify-center rounded-full" aria-label="Menu">
            <Icon name="menu" />
          </button>
        )}
      </header>
    );
  }
  return (
    <header className={`grid h-14 shrink-0 grid-cols-[48px_1fr_48px] items-center px-3 ${tone}`}>
      <Link href={backHref} className="flex size-12 items-center justify-center rounded-full" aria-label="Back">
        <Icon name="chevron-left" />
      </Link>
      <h1 className="text-heading truncate text-center">{title}</h1>
      <div>{right}</div>
    </header>
  );
}

export type Tab = { label: string; href: string; icon: IconName };

/** Matches "Tab bar" in Figma. Labels always show; the active tab is coloured and bold. */
export function TabBar({ tabs, active }: { tabs: Tab[]; active: string }) {
  return (
    <nav className="sticky bottom-0 flex shrink-0 border-t border-border-subtle bg-surface px-2 pb-[max(env(safe-area-inset-bottom),12px)] pt-2">
      {tabs.map((t) => {
        const on = t.label === active;
        return (
          <Link
            key={t.label}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-1 text-[12px] leading-4 ${on ? "font-semibold text-primary" : "text-ink-muted"}`}
          >
            <Icon name={t.icon} />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Large page heading with optional description (Figma: "Heading" frame). */
export function PageHeading({ title, description, dark = false }: { title: string; description?: string; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className={`text-display ${dark ? "text-on-inverse" : "text-ink"}`}>{title}</h2>
      {description && <p className={`text-body ${dark ? "text-on-inverse-muted" : "text-ink-muted"}`}>{description}</p>}
    </div>
  );
}

/** "Step 1 of 3" progress bar used in multi-step flows. */
export function Steps({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-label text-ink-muted">
        Step {current} of {total}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i < current ? "bg-primary" : "bg-border-subtle"}`} />
        ))}
      </div>
    </div>
  );
}
