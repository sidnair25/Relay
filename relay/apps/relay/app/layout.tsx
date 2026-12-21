import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Relay",
  description: "Roadside help, wherever you stop.",
  applicationName: "Relay",
  // Browser tab icons: one for light browser themes, one for dark.
  icons: {
    icon: [
      { url: "/favicon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: "/app-icon/180", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: "Relay", statusBarStyle: "black-translucent" },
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
        {/* The app is designed for phones; on wider screens it sits in a phone-width column. */}
        <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-canvas">
          <StoreProvider>{children}</StoreProvider>
        </div>
      </body>
    </html>
  );
}
