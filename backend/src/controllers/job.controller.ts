import { Request, Response } from "express"
import { z } from "zod"
import { jobService } from "../services/job.service.js"
import { userService } from "../services/user.service.js"
import { jobProcessor } from "../services/job-processor.service.js"

const createJobSchema = z.object({
  teamId: z.string().optional()
})

export const jobController = {
  async createJob(req: Request, res: Response) {
    try {
      const clerkId = req.clerkId

      if (!clerkId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const validation = createJobSchema.safeParse(req.body)

      if (!validation.success) {
        return res.status(400).json({
          error: "Validation failed",
          details: validation.error.message
        })
      }

      const user = await userService.getUserByClerkId(clerkId)

      if (!user) {
        return res.status(404).json({ error: "User not found" })
      }

      const job = await jobService.createJob({
        userId: user.id,
        teamId: validation.data.teamId
      })

      jobProcessor.processJob(job.id).catch(error => {
        console.error(`Failed to start processing job ${job.id}:`, error)
      })

      return res.status(201).json(job)
    } catch (error) {
      console.error("Error creating job:", error)
      return res.status(500).json({ error: "Internal server error" })
    }
  },

  async getJobs(req: Request, res: Response) {
    try {
      const clerkId = req.clerkId

      if (!clerkId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const user = await userService.getUserByClerkId(clerkId)

      if (!user) {
        return res.status(404).json({ error: "User not found" })
      }

      let jobs
      if (user.teamId) {
        jobs = await jobService.getJobsByTeamId(user.teamId)
      } else {
        jobs = await jobService.getJobsByUserId(user.id)
      }

      return res.json(jobs)
    } catch (error) {
      console.error("Error getting jobs:", error)
      return res.status(500).json({ error: "Internal server error" })
    }
  },

  async getJobById(req: Request, res: Response) {
    try {
      const { jobId } = req.params
      const clerkId = req.clerkId

      if (!clerkId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const job = await jobService.getJobById(jobId)

      if (!job) {
        return res.status(404).json({ error: "Job not found" })
      }

      const user = await userService.getUserByClerkId(clerkId)

      if (!user) {
        return res.status(404).json({ error: "User not found" })
      }

      if (job.userId !== user.id && job.teamId !== user.teamId) {
        return res.status(403).json({ error: "Forbidden" })
      }

      return res.json(job)
    } catch (error) {
      console.error("Error getting job:", error)
      return res.status(500).json({ error: "Internal server error" })
    }
  }
}
