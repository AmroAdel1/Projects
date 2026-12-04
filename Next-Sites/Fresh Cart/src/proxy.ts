import { NextResponse } from "next/server"
import { auth } from "./auth"

const authRoutes = ["/login", "/register"] // blocked when signed in
const protectedRoutes = ["/profile", "/checkout", "/orders"] // blocked when signed out (/profile covers /profile/orders)

export default auth((req) => {
  const { pathname } = req.nextUrl
  const isLoggedIn = !!req.auth

  const isAuthRoute = authRoutes.includes(pathname)
  const isProtected = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )

  // signed in -> can't see sign in / sign up
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/", req.nextUrl))
  }

  // signed out -> can't see account pages, send to login and come back after
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", req.nextUrl)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/login", "/register", "/profile/:path*", "/orders", "/checkout"],
}
