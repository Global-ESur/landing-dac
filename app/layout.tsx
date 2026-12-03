import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "IP.Arte - Licencias para uso de obras audiovisuales",
  description: "Hacé uso legal de tus pantallas y dale vida a tu negocio. Empresa autorizada por DAC.",
  generator: "v0.app",
  openGraph: {
    title: "IP.Arte - Licencias para uso de obras audiovisuales",
    description: "Hacé uso legal de tus pantallas y dale vida a tu negocio. Empresa autorizada por DAC.",
    images: [
      {
        url: "/logo-iparte.svg",
        width: 1200,
        height: 630,
        alt: "IP.Arte Logo",
      },
    ],
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IP.Arte - Licencias para uso de obras audiovisuales",
    description: "Hacé uso legal de tus pantallas y dale vida a tu negocio. Empresa autorizada por DAC.",
    images: ["/logo-iparte.svg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${geistSans.variable} ${geistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
