import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Source_Sans_3 } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { SITE_META } from "@/data/site-data";
import "@/styles/mediconnect.css";

const displayFont = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_META.name,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: "/assets/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
