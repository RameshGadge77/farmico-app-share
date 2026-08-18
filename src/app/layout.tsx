import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { siteConfig, siteOrigin } from "@/lib/site-config"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: siteConfig.appName,
    template: `%s · ${siteConfig.appName}`,
  },
  description: siteConfig.tagline,
  openGraph: {
    title: siteConfig.appName,
    description: siteConfig.tagline,
    url: siteOrigin,
    siteName: siteConfig.appName,
    type: "website",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-emerald-100 bg-white py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.appName}. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
