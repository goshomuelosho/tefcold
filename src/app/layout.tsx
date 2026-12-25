import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEFCOLD BG",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bg">
      <head>
        {["manrope-latin-wght-normal", "manrope-cyrillic-wght-normal", "montserrat-latin-900-normal"].map((font) => (
          <link key={font} rel="preload" href={`/fonts/${font}.woff2`}
            as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
