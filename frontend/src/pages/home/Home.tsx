import { useUser } from "@clerk/clerk-react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/UI/button/Button"
import { Title } from "@/components/UI/text/Text"
import styles from "./home.module.scss"

export function Home() {
  const { isSignedIn } = useUser()
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <Title size="5xl" level={1}>
        Job Dispatch & Monitoring System
      </Title>

      {isSignedIn ? (
        <Button onClick={() => navigate("/dashboard")}>Go to Dashboard</Button>
      ) : (
        <div className={styles.actions}>
          <Button onClick={() => navigate("/sign-in")}>Sign In</Button>
          <Button onClick={() => navigate("/sign-up")}>Sign Up</Button>
        </div>
      )}
    </div>
  )
}
