import { Router } from "express"
import userRoutes from "./user.routes.js"
import webhookRoutes from "./webhook.routes.js"
import jobRoutes from "./job.routes.js"

const router = Router()

router.get("/health", (_req, res) => {
  res.json({ status: "ok" })
})

router.use("/users", userRoutes)
router.use("/webhooks", webhookRoutes)
router.use("/jobs", jobRoutes)

export default router
