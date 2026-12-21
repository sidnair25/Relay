"use client";

import { AppBar, Icon } from "@relay/ui";
import { useRouter } from "next/navigation";
import { DriverTabs, MapPill, MapView } from "@/components/common";
import { ContactButtons, SheetNote, StatusSheet } from "@/components/StatusSheet";
import { workshops } from "@/lib/data";
import { useStore } from "@/lib/store";

// "08 Mechanic on the way"
export default function MechanicOnTheWay() {
  const router = useRouter();
  const { request, clearRequest } = useStore();
  const w = workshops.find((x) => x.id === request.workshopId) ?? workshops[0];

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <div className="h-[env(safe-area-inset-top)]" />
      <AppBar backHref="/home" title="Your request" />
      <div className="relative min-h-[300px] flex-1">
        <MapView height="100%" rounded={false} zoom={0.02} label="Map showing your mechanic’s route" />
        <MapPill>
          <Icon name="check" size={18} className="text-primary" />
          Mechanic confirmed
        </MapPill>
      </div>
      <StatusSheet
        eta={`${w.etaMin - 5} min`}
        name="Ravi Kumar"
        details={`${w.name} · 4.8 rating · Car mechanic`}
      >
        <SheetNote>Agree on the price with Ravi before any work starts.</SheetNote>
        <ContactButtons callLabel="Call Ravi" />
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
