import "react";

// lets inline styles set CSS custom properties, e.g. style={{ "--r": "-2deg" }}
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
