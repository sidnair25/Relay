import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relay Partner",
  description: "Drivers need help. You fix it.",
  applicationName: "Relay Partner",
  appleWebApp: { capable: true, title: "Relay Partner", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#1B2632",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-inverse antialiased">
        <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-canvas">{children}</div>
      </body>
    </html>
  );
}
