type LogoProps = {
  /** "light" for cream backgrounds, "dark" for navy backgrounds */
  theme?: "light" | "dark";
  /** Show "partner" after the wordmark (Relay Partner app) */
  partner?: boolean;
  /** Height of the arrow mark in pixels; the wordmark scales with it */
  size?: number;
};

/** The Relay arrow mark, exported from the Figma file. */
export function RelayMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={(size * 160) / 129}
      height={size}
      viewBox="0 0 160 129"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M44.0758 45.7574L142.406 65.4745L151.301 21.1163C151.301 21.1163 53.2731 1.2563 49.4563 0.480979C44.9432 -0.435797 39.4017 0.13423 36.6794 0.734387C33.2532 1.4897 30.9124 4.05647 29.8218 6.8603C29.1828 10.0058 29.9137 11.5694 30.0939 12.3841L34.9005 34.4505C35.225 35.917 36.1997 39.3934 37.502 41.5672C38.8043 43.7409 42.4272 45.2664 44.0758 45.7574Z"
        fill="#813F2C"
      />
      <path
        d="M6.50254 82.5253L79.117 50.0829L97.6442 91.6612C97.6442 91.6612 25.1391 123.969 21.5816 125.555C17.375 127.429 11.8418 128.075 9.05414 128.08C5.54576 128.087 2.70363 126.089 1.03047 123.589C-0.276 120.657 0.0980959 118.972 0.0972605 118.138L8.52335e-06 95.554C-0.00149489 94.052 0.195379 90.4469 0.994889 88.0423C1.7944 85.6377 4.99978 83.3624 6.50254 82.5253Z"
        fill="#A35139"
      />
      <path
        d="M153.472 66.6989L80.8576 99.1412L62.3303 57.5629C62.3303 57.5629 134.835 25.2547 138.393 23.6695C142.6 21.7951 148.133 21.1488 150.92 21.1438C154.429 21.1375 157.271 23.135 158.944 25.6353C160.251 28.5671 159.876 30.2521 159.877 31.0865L159.975 53.6702C159.976 55.1721 159.779 58.7772 158.98 61.1818C158.18 63.5864 154.975 65.8617 153.472 66.6989Z"
        fill="#A35139"
      />
      <path
        d="M124.377 29.9148L64.6203 49.8769L74.9444 51.9471L124.377 29.9148Z"
        fill="#000000"
        fillOpacity={0.35}
      />
    </svg>
  );
}

/** Relay / Relay Partner logo, matching the "Logo / Relay" component in Figma. */
export function Logo({ theme = "light", partner = false, size = 28 }: LogoProps) {
  const wordColour = theme === "light" ? "var(--color-primary)" : "var(--color-on-inverse)";
  const partnerColour = theme === "light" ? "var(--color-ink)" : "var(--color-on-inverse-muted)";
  const fontSize = size * 1.07;
  return (
    <span
      role="img"
      aria-label={partner ? "Relay Partner" : "Relay"}
      style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28 }}
    >
      <RelayMark size={size} />
      <span
        aria-hidden="true"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize,
          lineHeight: 1,
          color: wordColour,
          letterSpacing: "-0.01em",
        }}
      >
        relay
        {partner && (
          <span style={{ fontWeight: 600, color: partnerColour }}> partner</span>
        )}
      </span>
    </span>
  );
}
