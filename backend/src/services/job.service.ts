import { JobStatus } from "../generated/prisma/index.js"
import { prisma } from "../lib/prisma.js"

export interface CreateJobData {
  userId: string
  teamId?: string
}

export interface UpdateJobData {
  status?: JobStatus
  progress?: number
  result?: string
}

export const jobService = {
  async createJob(data: CreateJobData) {
    return await prisma.job.create({
      data: {
        userId: data.userId,
        teamId: data.teamId,
        status: JobStatus.PENDING,
        progress: 0
      },
      include: {
        user: true,
        team: true
      }
    })
  },

  async getJobById(jobId: string) {
    return await prisma.job.findUnique({
      where: { id: jobId },
      include: {
        user: true,
        team: true
      }
    })
  },

  async getJobsByUserId(userId: string) {
    return await prisma.job.findMany({
      where: { userId },
      include: {
        user: true,
        team: true
      },
      orderBy: { createdAt: "desc" }
    })
  },

  async getJobsByTeamId(teamId: string) {
    return await prisma.job.findMany({
      where: { teamId },
      include: {
        user: true,
        team: true
      },
      orderBy: { createdAt: "desc" }
    })
  },

  async getAllJobs() {
    return await prisma.job.findMany({
      include: {
        user: true,
        team: true
      },
      orderBy: { createdAt: "desc" }
    })
  },

  async updateJob(jobId: string, data: UpdateJobData) {
    return await prisma.job.update({
      where: { id: jobId },
      data,
      include: {
        user: true,
        team: true
      }
    })
  },

  async deleteJob(jobId: string) {
    return await prisma.job.delete({
      where: { id: jobId }
    })
  }
}
