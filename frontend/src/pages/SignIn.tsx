import { SignIn as ClerkSignIn } from "@clerk/clerk-react"

export function SignIn() {
  return (
    <div className="centered-container">
      <ClerkSignIn routing="path" path="/sign-in" />
    </div>
  )
}
