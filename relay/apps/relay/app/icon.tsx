import { ImageResponse } from "next/og";
import { AppIcon } from "@relay/ui";

// Generates the app icons as PNGs at /icon/192 and /icon/512.
export function generateImageMetadata() {
  return [192, 512].map((s) => ({ id: String(s), size: { width: s, height: s }, contentType: "image/png" }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  return new ImageResponse(<AppIcon size={size} background="#EEE9DF" />, { width: size, height: size });
}
