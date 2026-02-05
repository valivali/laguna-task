import { Router } from "express"
import { jobController } from "../controllers/job.controller.js"
import { requireAuth } from "../middlewares/auth.middleware.js"

const router = Router()

router.post("/", requireAuth, jobController.createJob)
router.get("/", requireAuth, jobController.getJobs)
router.get("/:jobId", requireAuth, jobController.getJobById)

export default router
