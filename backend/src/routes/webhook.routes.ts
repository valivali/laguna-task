import { Router } from "express"
import { userController } from "../controllers/user.controller.js"

const router = Router()

router.post("/clerk", userController.handleClerkWebhook)

export default router
