import type { Metadata } from "next";
import { Inter_Tight, Caveat } from "next/font/google";
import { SmoothScrollProvider } from "@/hooks/useSmoothScroll";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { RouteTransitionLoader } from "@/components/chrome/RouteTransitionLoader";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coderkube.com"),
  title: {
    default: "CoderKube — Digital Design, Engineering & App Development Studio",
    template: "%s · CoderKube Technologies",
  },
  description:
    "CoderKube Technologies — 10+ years of excellence in custom web design, web development, iOS & Android apps, UI/UX design, e-commerce, and digital growth since 2015.",
  openGraph: {
    type: "website",
    siteName: "CoderKube Technologies",
    title: "CoderKube — Digital Design, Engineering & App Development Studio",
    description:
      "10+ years of excellence in custom web design, web development, iOS & Android apps, UI/UX design, e-commerce, and digital growth since 2015.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoderKube — Digital Design, Engineering & App Development Studio",
    description:
      "10+ years of excellence in custom web design, web development, iOS & Android apps, UI/UX design, and digital growth since 2015.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScrollProvider>
          <CustomCursor />
          <RouteTransitionLoader />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
