import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "PromptPenny",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <h1>PROMPTPENNY</h1>
      <body>{children}</body>
    </html>
  )
}
