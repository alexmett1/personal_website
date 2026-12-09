import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { Footer } from "@/components/footer"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const title = "Alex Mettenheimer | AI Implementation & Deployment"
const description =
  "Former Lumen account executive, top 2 of 10 reps at 108% of quota, now building AI workflow tools. Open to Implementation Associate and Deployment Specialist roles."

export const metadata: Metadata = {
  metadataBase: new URL("https://alexmettenheimer.com"),
  title: {
    default: title,
    template: "%s | Alex Mettenheimer",
  },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: "Alex Mettenheimer",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <NavBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
