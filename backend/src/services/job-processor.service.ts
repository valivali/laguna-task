import { JobStatus } from "../generated/prisma/index.js"
import { getIO } from "../lib/socket.js"
import { jobService } from "./job.service.js"

export class JobProcessor {
  private processingJobs: Set<string> = new Set()

  async processJob(jobId: string) {
    if (this.processingJobs.has(jobId)) {
      console.log(`Job ${jobId} is already being processed`)
      return
    }

    this.processingJobs.add(jobId)

    try {
      await jobService.updateJob(jobId, {
        status: JobStatus.RUNNING,
        progress: 0
      })

      this.emitJobUpdate(jobId)

      const duration = Math.floor(Math.random() * 50000) + 10000
      const steps = 10
      const stepDuration = duration / steps

      for (let i = 1; i <= steps; i++) {
        await this.sleep(stepDuration)

        const progress = Math.floor((i / steps) * 100)
        await jobService.updateJob(jobId, {
          progress
        })

        this.emitJobUpdate(jobId)
      }

      const success = Math.random() > 0.2

      if (success) {
        await jobService.updateJob(jobId, {
          status: JobStatus.COMPLETED,
          progress: 100,
          result: `Job completed successfully at ${new Date().toISOString()}`
        })
      } else {
        await jobService.updateJob(jobId, {
          status: JobStatus.FAILED,
          result: `Job failed: Random failure for testing purposes`
        })
      }

      this.emitJobUpdate(jobId)

      console.log(`Job ${jobId} finished with status: ${success ? "COMPLETED" : "FAILED"}`)
    } catch (error) {
      console.error(`Error processing job ${jobId}:`, error)

      try {
        await jobService.updateJob(jobId, {
          status: JobStatus.FAILED,
          result: `Job failed: ${error instanceof Error ? error.message : "Unknown error"}`
        })
        this.emitJobUpdate(jobId)
      } catch (updateError) {
        console.error(`Failed to update job ${jobId} status:`, updateError)
      }
    } finally {
      this.processingJobs.delete(jobId)
    }
  }

  private async emitJobUpdate(jobId: string) {
    try {
      const job = await jobService.getJobById(jobId)
      if (job) {
        const io = getIO()
        io.emit("job:updated", job)

        if (job.teamId) {
          io.emit(`team:${job.teamId}:job:updated`, job)
        }
      }
    } catch (error) {
      console.error(`Failed to emit job update for ${jobId}:`, error)
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

export const jobProcessor = new JobProcessor()
