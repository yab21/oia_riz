import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Rubik, Montserrat } from "next/font/google";
import "./globals.css";

// Configuration des polices Google Fonts
const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100'], // Montserrat Thin 100
  variable: '--font-montserrat',
  display: 'swap',
});

import { Header } from "@/components/layout";
import Footer from "@/components/layout/footer";
import {
  defaultMetadata,
  generateOrganizationSchema,
} from "@/lib/seo/metadata";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AnalyticsProvider } from "@/components/providers/analytics-provider";
import { PerformanceMonitor } from "@/components/ui/performance-monitor";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();

  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable} ${rubik.variable} ${montserrat.variable}`}>
      <head>
        {/* Schema.org JSON-LD pour l'organisation */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${GeistSans.className} antialiased`}>
        <AnalyticsProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AnalyticsProvider>

        {/* Performance Monitor (développement uniquement) */}
        <PerformanceMonitor />

        {/* Google Analytics 4 */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}

        {/* Vercel Analytics */}
        <Analytics />

        {/* Vercel Speed Insights */}
        <SpeedInsights />
      </body>
    </html>
  );
}
