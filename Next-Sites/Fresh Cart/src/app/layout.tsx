import { Geist_Mono, Exo } from "next/font/google"

import "./globals.css"
import { cn } from "../../lib/utils"
import Navbar from "@/components/myComponents/Layout/Navbar/Navbar"
import Footer from "@/components/myComponents/Layout/Footer/Footer"
import { SessionProvider } from "next-auth/react"
import { ToastContainer } from "react-toastify"
import CartContextProvider from "@/context/CartContext"
import WishListContextProvider from "@/context/WishListContext"

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
})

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
        exo.variable
      )}
    >
      <body>
        <SessionProvider>
          <CartContextProvider>
            <WishListContextProvider>
              <Navbar />
              {children}
              <Footer />
              <ToastContainer />
            </WishListContextProvider>
          </CartContextProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
