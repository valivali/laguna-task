import dotenv from "dotenv"

dotenv.config()

interface EnvConfig {
  port: number
  databaseUrl: string
  clerkSecretKey: string
  clerkWebhookSecret?: string
}

function validateEnv(): EnvConfig {
  const databaseUrl = process.env.DATABASE_URL
  const clerkSecretKey = process.env.CLERK_SECRET_KEY

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required")
  }

  if (!clerkSecretKey) {
    throw new Error("CLERK_SECRET_KEY is required")
  }

  return {
    port: Number(process.env.PORT) || 4000,
    databaseUrl,
    clerkSecretKey,
    clerkWebhookSecret: process.env.CLERK_WEBHOOK_SECRET
  }
}

export const env = validateEnv()
