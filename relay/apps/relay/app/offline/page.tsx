import { AppBar, ButtonLink, Icon, ListRow, PageHeading, Screen } from "@relay/ui";
import { DriverTabs } from "@/components/common";

// "13 Offline". Shown when the phone has no connection.
export default function Offline() {
  return (
    <Screen header={<AppBar />} tabs={<DriverTabs active="Home" />} footer={<ButtonLink href="/home" variant="secondary">Try again</ButtonLink>}>
      <div className="flex items-center gap-3 rounded-2xl bg-inverse px-4 py-3.5 text-on-inverse">
        <Icon name="wifi-off" className="text-accent" />
        <div>
          <p className="text-body-strong">You’re offline</p>
          <p className="text-caption text-on-inverse-muted">We’ll reconnect automatically when signal returns.</p>
        </div>
      </div>
      <PageHeading title="You can still get help" description="Requesting a mechanic needs mobile data. Phone calls and these tools work without it." />
      <div className="flex flex-col gap-2.5">
        <ListRow href="/helplines" icon="phone" title="Emergency helplines" subtitle="Call 112, 1073 or 1033" />
        <ListRow href="/guide" icon="book" title="The guide" subtitle="Step-by-step fixes" />
        <ListRow href="/breathe" icon="smile" title="Take a moment" subtitle="A short breathing exercise" />
      </div>
    </Screen>
  );
}
