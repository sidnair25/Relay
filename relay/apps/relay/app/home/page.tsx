"use client";

import { AppBar, ButtonLink, Icon, ListRow, Screen } from "@relay/ui";
import Link from "next/link";
import { DriverTabs } from "@/components/common";
import { useStore } from "@/lib/store";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

// "03 Home"
export default function Home() {
  const { vehicles, request } = useStore();
  const activeRequest = request.workshopId || request.help === "tow";
  return (
    <Screen header={<AppBar />} tabs={<DriverTabs active="Home" />}>
      <div className="flex flex-col gap-3">
        <h2 className="text-title">{greeting()}</h2>
        <Link href="/vehicles" className="flex items-center gap-2.5 rounded-xl bg-surface px-3.5 py-3">
          <Icon name="car" size={20} className="text-ink-muted" />
          <span className="text-label flex-1">
            {vehicles.length} saved vehicle{vehicles.length === 1 ? "" : "s"}
          </span>
          <span className="text-label text-link">Manage</span>
        </Link>
      </div>

      {activeRequest ? (
        <Link href={request.help === "tow" ? "/assist/tow" : "/assist/waiting"} className="flex flex-col gap-1 rounded-2xl bg-inverse p-5 text-on-inverse">
          <span className="text-label text-accent">Request in progress</span>
          <span className="text-heading">{request.help === "tow" ? "Your tow truck is on the way" : "Your mechanic request"}</span>
          <span className="text-caption text-on-inverse-muted">Tap to see the latest status</span>
        </Link>
      ) : (
        <section className="flex flex-col gap-3 rounded-[20px] bg-inverse p-6">
          <p className="text-label text-accent">Broken down?</p>
          <h3 className="text-title text-on-inverse">Get roadside assistance</h3>
          <p className="text-body text-on-inverse-muted">Tell us what’s wrong and we’ll send a mechanic or a tow truck to you.</p>
          <div className="pt-1">
            <ButtonLink href="/assist" variant="accent">
              Request help
            </ButtonLink>
          </div>
        </section>
      )}

      <section className="flex flex-col gap-2.5">
        <h3 className="text-heading">Other help</h3>
        <ListRow href="/share-location" icon="navigation" title="Share live location" subtitle="Send your position to trusted contacts" />
        <ListRow href="/guide" icon="book" title="The guide" subtitle="Step-by-step fixes you can do yourself" />
        <ListRow href="/helplines" icon="alert" title="Emergency helplines" subtitle="Police, ambulance and highway help" />
        <ListRow href="/nearby" icon="fuel" title="Fuel and service nearby" subtitle="Petrol pumps, EV charging, service centres" />
      </section>
    </Screen>
  );
}
