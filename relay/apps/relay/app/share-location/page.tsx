"use client";

import { AppBar, Button, Chip, Icon, PageHeading, Screen } from "@relay/ui";
import { useEffect, useState } from "react";
import { DriverTabs, MapView } from "@/components/common";
import { sampleLocation } from "@/lib/data";

const durations = ["1 hour", "Until help arrives", "8 hours"];

// "20 Share location". Opens the phone's share sheet (WhatsApp, SMS, etc.) with a map link.
// Live, updating location sharing comes in Phase 3.
export default function ShareLocation() {
  const [duration, setDuration] = useState(durations[1]);
  const [pos, setPos] = useState({ lat: sampleLocation.lat, lng: sampleLocation.lng });
  const [status, setStatus] = useState<string>();

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition((p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }));
  }, []);

  async function share() {
    const url = `https://maps.google.com/?q=${pos.lat.toFixed(6)},${pos.lng.toFixed(6)}`;
    const text = `My vehicle has broken down and I’m waiting for roadside help. This is where I am:`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "My location", text, url });
        setStatus("Shared.");
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setStatus("Link copied. Paste it into WhatsApp or a text message.");
      }
    } catch {
      setStatus(undefined);
    }
  }

  return (
    <Screen
      header={<AppBar backHref="/home" title="Share location" />}
      tabs={<DriverTabs active="Home" />}
      footer={
        <>
          <Button onClick={share}>Share my location</Button>
          {status && (
            <p className="text-caption text-center text-ink-muted" role="status">
              {status}
            </p>
          )}
        </>
      }
    >
      <PageHeading title="Let someone follow your trip" description="Send family or friends a link to where you are, using WhatsApp, SMS or any app on your phone." />
      <MapView lat={pos.lat} lng={pos.lng} height={180} />
      <fieldset>
        <legend className="text-label mb-2">Share for</legend>
        <div className="flex flex-wrap gap-2">
          {durations.map((d) => (
            <Chip key={d} selected={d === duration} onClick={() => setDuration(d)}>
              {d}
            </Chip>
          ))}
        </div>
      </fieldset>
      <p className="text-caption flex items-start gap-2 text-ink-muted">
        <Icon name="clock" size={16} className="mt-0.5" />
        Preview version: this sends your current spot. Live updates while you wait come in a later version.
      </p>
    </Screen>
  );
}
