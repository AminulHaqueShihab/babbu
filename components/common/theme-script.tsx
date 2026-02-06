import Script from "next/script";
import { getThemeScript } from "@/lib/config/theme";

export function ThemeScript() {
  return (
    <Script
      id="babbu-theme-script"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: getThemeScript() }}
    />
  );
}
