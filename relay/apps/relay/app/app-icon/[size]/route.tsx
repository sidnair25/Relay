import { ImageResponse } from "next/og";
import { AppIcon } from "@relay/ui";

// Home-screen app icons: /app-icon/192 and /app-icon/512 (Android, via the manifest) and /app-icon/180 (iPhone).
// The browser tab icons are separate PNGs in /public (favicon-light.png and favicon-dark.png).
export function generateStaticParams() {
  return [{ size: "180" }, { size: "192" }, { size: "512" }];
}

export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const requested = Number((await params).size);
  const size = [180, 192, 512].includes(requested) ? requested : 512;
  return new ImageResponse(<AppIcon size={size} background="#EEE9DF" />, { width: size, height: size });
}
