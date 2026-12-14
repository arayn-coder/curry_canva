import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { NavigationProvider } from "@/components/NavigationContext";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Curry Canva",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Curry Canva",
    "AI Video Generation",
    "AI Video Production",
    "AI UGC Videos",
    "Product Advertisement Videos",
    "Brand Promotional Videos",
    "Creative Video Agency",
  ],
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    type: "website",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/api/assets/logo",
        width: 1536,
        height: 1024,
        alt: "Curry Canva AI Video Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/api/assets/logo"],
  },
  icons: {
    icon: "/api/assets/logo",
    apple: "/api/assets/logo",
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
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#070709] font-sans text-zinc-100 antialiased">
        <MotionProvider>
          <NavigationProvider>
            <Navbar />
            <main className="flex-1 pt-20">{children}</main>
            <Footer />
          </NavigationProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
