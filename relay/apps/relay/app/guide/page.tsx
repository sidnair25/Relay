import { AppBar, Icon, IconTile, PageHeading, Screen } from "@relay/ui";
import Link from "next/link";
import { DriverTabs } from "@/components/common";
import { guides } from "@/lib/data";

// "09 The guide"
export default function Guide() {
  return (
    <Screen header={<AppBar backHref="/home" title="The guide" />} tabs={<DriverTabs active="Home" />}>
      <PageHeading title="Fix it yourself" description="Short guides for common roadside fixes. Pull over somewhere safe before you start." />
      <ul className="flex flex-col gap-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guide/${g.slug}`} className="flex items-center gap-3.5 rounded-2xl bg-surface p-3">
              <IconTile name="play" size={56} />
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-body-strong">{g.title}</span>
                <span className="text-caption text-ink-muted">
                  {g.minutes} min · {g.level} · {g.for}
                </span>
              </span>
              <Icon name="chevron-right" size={20} className="text-ink-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
