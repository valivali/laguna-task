export interface UserData {
  id: string
  clerkId: string
  email: string
  name: string | null
  teamId: string | null
  team: Team | null
  jobs: Job[]
  createdAt: string
  updatedAt: string
}

export interface Team {
  id: string
  name: string
}

export interface Job {
  id: string
  userId: string
  teamId: string | null
  status: JobStatus
  progress: number
  result: string | null
  createdAt: string
  updatedAt: string
}

export const JobStatus = {
  PENDING: "PENDING",
  RUNNING: "RUNNING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED"
} as const

export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus]
