import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@clerk/clerk-react"
import type { Job, CreateJobInput } from "@/types/job"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api"

export function useJobsQuery() {
  const { getToken, isSignedIn } = useAuth()

  return useQuery({
    queryKey: ["jobs"],
    queryFn: async (): Promise<Job[]> => {
      const token = await getToken()

      if (!token) {
        throw new Error("No auth token available")
      }

      const response = await fetch(`${API_BASE_URL}/jobs`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      })

      if (!response.ok) {
        throw new Error("Failed to fetch jobs")
      }

      return response.json()
    },
    enabled: isSignedIn,
    refetchInterval: 5000,
    staleTime: 0
  })
}

export function useCreateJobMutation() {
  const { getToken } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateJobInput): Promise<Job> => {
      const token = await getToken()

      if (!token) {
        throw new Error("No auth token available")
      }

      const response = await fetch(`${API_BASE_URL}/jobs`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to create job")
      }

      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] })
    }
  })
}
