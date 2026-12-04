"use client"

import { useState } from "react"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck } from "@fortawesome/free-solid-svg-icons"
import { primaryButton, Stepper } from "../shared"
import EmailStepForm from "./EmailStepForm"
import CodeStepForm from "./CodeStepForm"
import PasswordStepForm from "./PasswordStepForm"


type Step = "email" | "code" | "password" | "done"

const stepNumber = { email: 1, code: 2, password: 3 } as const
const copy = {
  email: {
    title: "Forgot Password?",
    text: "Enter your email and we’ll send you a 6-digit code",
  },
  code: { title: "Check Your Email", text: "" },
  password: {
    title: "Create New Password",
    text: "Your new password must be different from previous passwords",
  },
} as const

export default function ForgotPasswordForm() {
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")

  return (
    <div className="w-full">
      <div className="rounded-2xl bg-white p-8 shadow-xl lg:p-12">
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-600">
              Fresh<span className="text-gray-800">Cart</span>
            </span>
          </div>
          {step !== "done" && (
            <>
              <h1 className="mb-2 text-2xl font-bold text-gray-800">
                {copy[step].title}
              </h1>
              <p className="text-gray-600">
                {step === "code"
                  ? `Enter the 6-digit code sent to ${email}`
                  : copy[step].text}
              </p>
            </>
          )}
        </div>

        {step === "done" ? (
          <div className="space-y-6 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <FontAwesomeIcon
                icon={faCheck}
                className="text-3xl text-green-600"
              />
            </div>
            <div>
              <h1 className="mb-2 text-2xl font-bold text-gray-800">
                Password Reset!
              </h1>
              <p className="text-gray-600">
                Your password has been successfully reset. You can now sign in
                with your new password.
              </p>
            </div>
            <Link href="/login" className={primaryButton}>
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <Stepper current={stepNumber[step]} />
            {step === "email" && (
              <EmailStepForm
                initial={email}
                onSent={(value) => {
                  setEmail(value)
                  setStep("code")
                }}
              />
            )}
            {step === "code" && (
              <CodeStepForm
                email={email}
                onVerified={() => setStep("password")}
                onChangeEmail={() => setStep("email")}
              />
            )}
            {step === "password" && (
              <PasswordStepForm email={email} onDone={() => setStep("done")} />
            )}
          </>
        )}
      </div>
    </div>
  )
}
