import { AppBar, Icon, PageHeading, Screen } from "@relay/ui";
import { DriverTabs } from "@/components/common";
import { helplines } from "@/lib/data";

// "10 Emergency helplines". These are real Indian numbers, so the call buttons really dial.
export default function Helplines() {
  return (
    <Screen header={<AppBar backHref="/home" title="Emergency helplines" />} tabs={<DriverTabs active="Home" />}>
      <PageHeading title="Call for help" description="If anyone is hurt or in danger, call 112 first." />
      <ul className="flex flex-col gap-3">
        {helplines.map((h) => (
          <li key={h.number}>
            <a
              href={`tel:${h.number}`}
              className={`flex items-center gap-3.5 rounded-2xl py-3.5 pl-4 pr-3 ${h.urgent ? "bg-inverse text-on-inverse" : "bg-surface"}`}
            >
              <span className={`text-title w-16 ${h.urgent ? "text-accent" : "text-primary-pressed"}`}>{h.number}</span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-body-strong">{h.title}</span>
                <span className={`text-caption ${h.urgent ? "text-on-inverse-muted" : "text-ink-muted"}`}>{h.description}</span>
              </span>
              <span
                className={`flex size-12 items-center justify-center rounded-full ${h.urgent ? "bg-accent text-ink" : "bg-primary text-white"}`}
                aria-label={`Call ${h.number}`}
              >
                <Icon name="phone" size={20} />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-caption text-ink-muted">Numbers shown are for India. Emergency calls work without mobile data.</p>
    </Screen>
  );
}
