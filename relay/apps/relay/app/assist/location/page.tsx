"use client";

import { AppBar, ButtonLink, Icon, PageHeading, Screen, Steps } from "@relay/ui";
import { useEffect, useState } from "react";
import { DriverTabs, MapView } from "@/components/common";
import { sampleLocation } from "@/lib/data";

// "06 Confirm location". Uses the phone's GPS if the driver allows it; otherwise a sample spot.
export default function ConfirmLocation() {
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<"finding" | "found" | "sample">("finding");

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setStatus("sample");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        setStatus("found");
      },
      () => setStatus("sample"),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }, []);

  const lat = pos?.lat ?? sampleLocation.lat;
  const lng = pos?.lng ?? sampleLocation.lng;

  return (
    <Screen
      header={<AppBar backHref="/assist/issue" title="Get assistance" />}
      tabs={<DriverTabs active="Assist" />}
      footer={<ButtonLink href="/assist/choose">Confirm location</ButtonLink>}
    >
      <Steps current={3} total={3} />
      <PageHeading title="Is this where you are?" />
      <MapView lat={lat} lng={lng} height={280} />
      <div className="flex items-start gap-3 rounded-2xl bg-surface p-4">
        <Icon name="map-pin" size={20} className="mt-0.5 text-primary" />
        <div className="flex flex-col gap-0.5">
          {status === "found" ? (
            <>
              <p className="text-body-strong">Your current location</p>
              <p className="text-caption text-ink-muted">
                {lat.toFixed(5)}, {lng.toFixed(5)}
              </p>
            </>
          ) : (
            <>
              <p className="text-body-strong">{sampleLocation.street}</p>
              <p className="text-caption text-ink-muted">{sampleLocation.landmark}</p>
            </>
          )}
        </div>
      </div>
      <p className="text-caption text-ink-muted" role="status">
        {status === "finding"
          ? "Finding your location…"
          : status === "sample"
            ? "We couldn’t get your location, so this is a sample spot. Allow location access to use yours."
            : "If the pin is a little off, share a nearby landmark when your mechanic calls."}
      </p>
    </Screen>
  );
}
