"use client";

import { AppBar, Icon } from "@relay/ui";
import { useRouter } from "next/navigation";
import { DriverTabs, MapPill, MapView } from "@/components/common";
import { ContactButtons, StatusSheet } from "@/components/StatusSheet";
import { rupees, towFare } from "@/lib/data";
import { useStore } from "@/lib/store";

// "07 Tow truck on the way"
export default function TowOnTheWay() {
  const router = useRouter();
  const { clearRequest } = useStore();
  const km = 1;
  const total = towFare.base + towFare.perKm * km;

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <div className="h-[env(safe-area-inset-top)]" />
      <AppBar backHref="/home" title="Your request" />
      <div className="relative min-h-[260px] flex-1">
        <MapView height="100%" rounded={false} zoom={0.02} label="Map showing the tow truck’s route" />
        <MapPill>
          <Icon name="check" size={18} className="text-primary" />
          Tow truck assigned
        </MapPill>
      </div>
      <StatusSheet eta="3 min" name="Maruthi Motors Towing" details="Ittamadu, Banashankari · KA 01 AB 7742">
        <div className="flex flex-col gap-2 rounded-2xl bg-inverse-raised px-4 py-3.5">
          {[
            ["Base fare", rupees(towFare.base)],
            [`Distance · ${km} km × ${rupees(towFare.perKm)}`, rupees(towFare.perKm * km)],
          ].map(([l, v]) => (
            <div key={l} className="text-caption flex justify-between text-on-inverse-muted">
              <span>{l}</span>
              <span>{v}</span>
            </div>
          ))}
          <div className="text-body-strong flex justify-between">
            <span>Estimated total</span>
            <span>{rupees(total)}</span>
          </div>
        </div>
        <ContactButtons callLabel="Call driver" />
        <button
          className="text-button h-10 text-on-inverse-muted"
          onClick={() => {
            clearRequest();
            router.push("/home");
          }}
        >
          Cancel request
        </button>
      </StatusSheet>
      <DriverTabs active="Assist" />
    </div>
  );
}
