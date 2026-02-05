import { ClerkProvider } from "@clerk/clerk-react"
import type { ReactNode } from "react"

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key")
}

const clerkAppearance = {
  layout: {
    socialButtonsVariant: "iconButton" as const,
    socialButtonsPlacement: "bottom" as const
  },
  variables: {
    colorPrimary: "#0F172A",
    colorBackground: "#FFFFFF",
    colorInputBackground: "#F8FAFC",
    colorInputText: "#1E293B"
  }
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      appearance={clerkAppearance}
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      afterSignOutUrl="/">
      {children}
    </ClerkProvider>
  )
}
