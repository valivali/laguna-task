import { verifyToken } from "@clerk/backend"
import { Request, Response, NextFunction } from "express"
import { env } from "../config/env.config.js"
import { prisma } from "../lib/prisma.js"

declare global {
  namespace Express {
    interface Request {
      userId?: string
      clerkId?: string
    }
  }
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized: No token provided" })
    }

    const token = authHeader.substring(7)

    const payload = await verifyToken(token, {
      secretKey: env.clerkSecretKey
    })

    if (!payload || !payload.sub) {
      return res.status(401).json({ error: "Unauthorized: Invalid token" })
    }

    const clerkId = payload.sub

    const user = await prisma.user.findUnique({
      where: { clerkId },
      select: { id: true }
    })

    if (!user) {
      return res.status(404).json({ error: "User not found" })
    }

    req.userId = user.id
    req.clerkId = clerkId

    next()
  } catch (error) {
    console.error("Auth middleware error:", error)
    return res.status(401).json({ error: "Unauthorized: Token verification failed" })
  }
}
