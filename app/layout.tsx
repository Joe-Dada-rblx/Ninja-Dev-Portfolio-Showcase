import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

// Static metadata that doesn't depend on runtime information
export const metadata: Metadata = {
  title: "Joe Dada's Portfolio | Terrain Artist & Map Designer | Open Source",
  description:
    "Professional environment creator specializing in immersive worlds, detailed terrains, and stunning visual effects. Open source portfolio to help other developers!",
  generator: "v0.dev",
  icons: {
    icon: "https://cdn.discordapp.com/attachments/942028297552941086/1400111379809304637/Y7x6spA.png?ex=688b72d5&is=688a2155&hm=1ab8e99359b436bda7cbaa5d9249d9cd243b8f56c3070e609d328b954b2588f9&", // We'll save the image as favicon.png
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Direct link to the favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
