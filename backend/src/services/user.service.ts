import { v4 as uuidv4 } from "uuid"
import { prisma } from "../lib/prisma.js"

export interface CreateUserData {
  clerkId: string
  email: string
  name?: string
}

export interface UpdateUserData {
  email?: string
  name?: string
  teamId?: string
}

export const userService = {
  async createUser(data: CreateUserData) {
    return await prisma.user.create({
      data: {
        id: uuidv4(),
        clerkId: data.clerkId,
        email: data.email,
        name: data.name
      }
    })
  },

  async getUserById(userId: string) {
    return await prisma.user.findUnique({
      where: { id: userId },
      include: {
        team: true,
        jobs: {
          orderBy: { createdAt: "desc" },
          take: 50
        }
      }
    })
  },

  async getUserByClerkId(clerkId: string) {
    return await prisma.user.findUnique({
      where: { clerkId },
      include: {
        team: true,
        jobs: {
          orderBy: { createdAt: "desc" },
          take: 50
        }
      }
    })
  },

  async updateUser(userId: string, data: UpdateUserData) {
    return await prisma.user.update({
      where: { id: userId },
      data
    })
  },

  async deleteUser(userId: string) {
    return await prisma.user.delete({
      where: { id: userId }
    })
  },

  async deleteUserByClerkId(clerkId: string) {
    return await prisma.user.delete({
      where: { clerkId }
    })
  },

  async upsertUser(data: CreateUserData) {
    return await prisma.user.upsert({
      where: { clerkId: data.clerkId },
      update: {
        email: data.email,
        name: data.name
      },
      create: {
        id: uuidv4(),
        clerkId: data.clerkId,
        email: data.email,
        name: data.name
      }
    })
  }
}
