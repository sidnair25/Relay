import { ImageResponse } from "next/og";
import { AppIcon } from "@relay/ui";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Icon used when someone adds the app to an iPhone home screen.
export default function AppleIcon() {
  return new ImageResponse(<AppIcon size={180} background="#EEE9DF" />, size);
}
