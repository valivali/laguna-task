import { z } from "zod"

export interface Job {
  id: string
  userId: string
  teamId: string | null
  status: JobStatus
  progress: number
  result: string | null
  createdAt: string
  updatedAt: string
  user?: {
    id: string
    email: string
    name: string | null
  }
  team?: {
    id: string
    name: string
  } | null
}

export const JobStatus = {
  PENDING: "PENDING",
  RUNNING: "RUNNING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED"
} as const

export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus]

export const createJobSchema = z.object({
  teamId: z.string().optional()
})

export type CreateJobInput = z.infer<typeof createJobSchema>
