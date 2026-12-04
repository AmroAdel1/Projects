import ForgotPasswordForm from "./Forms/ForgotPasswordForm";
import IllustrationShell from "./IllustrationShell";

export default function ForgotPasswordFlow() {
  return (
    <div id="forgot-password-section" className="container mx-auto px-4 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <IllustrationShell />
        <ForgotPasswordForm />
      </div>
    </div>
  )
}
