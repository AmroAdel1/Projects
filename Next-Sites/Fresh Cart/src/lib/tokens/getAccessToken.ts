import { auth } from "@/auth"

export async function getAccessToken(): Promise<string | null> {
  const session = await auth()
  return session?.accessToken ?? null
}

/*
  const jwt = await getToken({
    req: { headers: await headers() }, // get headers
    secret: process.env.AUTH_SECRET, // to decrypt cookies
  })
  return jwt?.accessToken ?? null
*/
