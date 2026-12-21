import { RelayMark } from "./Logo";

/**
 * Square app icon: the Relay mark centred on a solid background.
 * Rendered to PNG by each app's icon routes (app/icon.tsx, app/apple-icon.tsx).
 * Relay uses cream, Relay Partner uses navy, so they're easy to tell apart on a home screen.
 */
export function AppIcon({ size, background }: { size: number; background: string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <RelayMark size={Math.round(size * 0.46)} />
    </div>
  );
}
