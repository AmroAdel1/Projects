import NextAuth, { CredentialsSignin } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { AllAuthResponse } from "./types/auth/auth.types"
class InvalidLoginError extends CredentialsSignin {
  code = "Invalid email and password"
  status = "fail"
}

declare module "next-auth" {
  interface User {
    accessToken?: string
  }
  interface Session {
    accessToken?: string
  }
}

// declare module "next-auth/jwt" {
//   interface JWT {
//     accessToken?: string
//   }
// }

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter Your Email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter Your Password",
        },
      },
      async authorize(credentials) {
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
            headers: {
              "content-type": "application/json",
            },
          }
        )
        const data: AllAuthResponse = await response.json()
        if (!response.ok || data.message !== "success")
          throw new InvalidLoginError()
        return {
          id: data.user.email,
          email: data.user.email,
          name: data.user.name,
          accessToken: data.token,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ user, token, trigger, session }) {
      if (user) {
        token.accessToken = user.accessToken
      }
      if (trigger === "update" && session) {
        if (session.name) token.name = session.name
        if (session.email) token.email = session.email
      }
      return token
    },
    async session({ session, token }) {
      if (token.accessToken) {
        session.accessToken = token.accessToken as string
      }
      return session
    },
  },
  pages: {
    signIn: "/login",
  },
})
