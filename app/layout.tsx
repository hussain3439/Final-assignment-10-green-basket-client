import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/shared/Navbar"
import Footer from "@/components/shared/Footer"
import { Toaster } from "sonner"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Toaster
            position="top-right"
            richColors
            closeButton
            expand={false}
            duration={4000}
            visibleToasts={3}
            theme="system"
            toastOptions={{
              classNames: {
                toast: "rounded-xl shadow-lg border border-border",
                title: "font-semibold text-sm",
                description: "text-sm",
                closeButton: "rounded-full",
              },
            }}
          />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
