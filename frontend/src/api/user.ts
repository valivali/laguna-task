import { useQuery } from "@tanstack/react-query"
import { useAuth } from "@clerk/clerk-react"
import type { UserData } from "@/types/user"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api"

export function useUserDataQuery() {
  const { getToken, isSignedIn } = useAuth()

  return useQuery({
    queryKey: ["user", "me"],
    queryFn: async (): Promise<UserData> => {
      const token = await getToken()

      if (!token) {
        throw new Error("No auth token available")
      }

      const response = await fetch(`${API_BASE_URL}/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      })

      if (!response.ok) {
        throw new Error("Failed to fetch user data")
      }

      return response.json()
    },
    enabled: isSignedIn,
    staleTime: 5 * 60 * 1000,
    retry: 1
  })
}
