import type React from "react"
// ... existing code ...
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// <CHANGE> Updated metadata for Metropolitano app
export const metadata: Metadata = {
  title: "Metropolitano Express Cero",
  description: "App de transporte urbano - Reserva de buses y recarga de tarjeta",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${_geist.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}