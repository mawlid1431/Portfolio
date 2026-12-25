import type { Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { ConvexClientProvider } from "@/components/layout/ConvexClientProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Analytics from "@/components/layout/Analytics";
import Grain from "@/components/layout/Grain";
import Navbar from "@/components/layout/Navbar";
import { getStructuredData, rootMetadata } from "@/lib/seo/site-metadata";

// Malitos brand typefaces, self-hosted by next/font (no runtime Google request):
// JetBrains Mono for headings/labels, Inter for body copy.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04070d" },
    { media: "(prefers-color-scheme: light)", color: "#eef1f6" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const structuredData = getStructuredData();
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          suppressHydrationWarning
          // apply saved theme before first paint to avoid a flash
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`,
          }}
        />
        <script
          nonce={nonce}
          suppressHydrationWarning
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-ink text-cream antialiased">
        <ConvexClientProvider>
          <SmoothScroll>
            <Navbar />
            {children}
          </SmoothScroll>
          <Grain />
          <Analytics />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
