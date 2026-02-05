import type { ReactNode } from "react"
import { AuthProvider } from "./AuthProvider"
import { ReactQueryProvider } from "./ReactQueryProvider"
import { UserProvider } from "./UserProvider"
import { SocketProvider } from "./SocketProvider"

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthProvider>
      <ReactQueryProvider>
        <SocketProvider>
          <UserProvider>{children}</UserProvider>
        </SocketProvider>
      </ReactQueryProvider>
    </AuthProvider>
  )
}
