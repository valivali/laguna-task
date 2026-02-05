import { SignUp as ClerkSignUp } from "@clerk/clerk-react"

export function SignUp() {
  return (
    <div className="centered-container">
      <ClerkSignUp routing="path" path="/sign-up" />
    </div>
  )
}
