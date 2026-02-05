import { Request, Response } from "express"
import { Webhook } from "svix"
import { env } from "../config/env.config.js"
import { userService } from "../services/user.service.js"

export const userController = {
  async getMe(req: Request, res: Response) {
    try {
      const userId = req.userId

      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" })
      }

      const user = await userService.getUserById(userId)

      if (!user) {
        return res.status(404).json({ error: "User not found" })
      }

      return res.json(user)
    } catch (error) {
      console.error("Error getting user:", error)
      return res.status(500).json({ error: "Internal server error" })
    }
  },

  async handleClerkWebhook(req: Request, res: Response) {
    try {
      const webhookSecret = env.clerkWebhookSecret

      if (!webhookSecret) {
        console.error("CLERK_WEBHOOK_SECRET is not configured")
        return res.status(500).json({ error: "Webhook secret not configured" })
      }

      const svixHeaders = {
        "svix-id": req.headers["svix-id"] as string,
        "svix-timestamp": req.headers["svix-timestamp"] as string,
        "svix-signature": req.headers["svix-signature"] as string
      }

      if (!svixHeaders["svix-id"] || !svixHeaders["svix-timestamp"] || !svixHeaders["svix-signature"]) {
        return res.status(400).json({ error: "Missing svix headers" })
      }

      const wh = new Webhook(webhookSecret)
      const payload = wh.verify(JSON.stringify(req.body), svixHeaders) as any

      const eventType = payload.type

      if (eventType === "user.created" || eventType === "user.updated") {
        const { id, email_addresses, first_name, last_name } = payload.data

        const email = email_addresses?.[0]?.email_address

        if (!email) {
          return res.status(400).json({ error: "Email not found in webhook payload" })
        }

        const name = first_name && last_name ? `${first_name} ${last_name}` : first_name || last_name || null

        await userService.upsertUser({
          clerkId: id,
          email,
          name: name || undefined
        })

        console.log(`User ${eventType}: ${id}`)
      } else if (eventType === "user.deleted") {
        const { id } = payload.data

        await userService.deleteUserByClerkId(id)

        console.log(`User deleted: ${id}`)
      }

      return res.status(200).json({ success: true })
    } catch (error) {
      console.error("Webhook error:", error)
      return res.status(400).json({ error: "Webhook verification failed" })
    }
  }
}
