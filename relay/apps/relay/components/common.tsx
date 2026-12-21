import { TabBar, type Tab } from "@relay/ui";
import { sampleLocation } from "@/lib/data";

const driverTabs: Tab[] = [
  { label: "Home", href: "/home", icon: "home" },
  { label: "Assist", href: "/assist", icon: "wrench" },
  { label: "Vehicles", href: "/vehicles", icon: "car" },
  { label: "Profile", href: "/profile", icon: "user" },
];

/** The driver app's tab bar. */
export function DriverTabs({ active }: { active: "Home" | "Assist" | "Vehicles" | "Profile" }) {
  return <TabBar tabs={driverTabs} active={active} />;
}

/**
 * A real map from OpenStreetMap (free, no account needed).
 * Phase 3 replaces this with a live map that shows the mechanic moving.
 */
export function MapView({
  height = 300,
  rounded = true,
  lat = sampleLocation.lat,
  lng = sampleLocation.lng,
  zoom = 0.012,
  label = "Map of your location",
}: {
  height?: number | string;
  rounded?: boolean;
  lat?: number;
  lng?: number;
  zoom?: number;
  label?: string;
}) {
  const bbox = [lng - zoom, lat - zoom * 0.7, lng + zoom, lat + zoom * 0.7].join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  return (
    <iframe
      title={label}
      src={src}
      loading="lazy"
      className={`w-full border-0 bg-surface ${rounded ? "rounded-2xl" : ""}`}
      style={{ height }}
    />
  );
}

/** Small pill floating over a map, e.g. "Tow truck assigned". */
export function MapPill({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-label absolute left-6 top-4 flex items-center gap-2 rounded-full bg-surface py-2.5 pl-3.5 pr-4 text-ink shadow-md">
      {children}
    </div>
  );
}
