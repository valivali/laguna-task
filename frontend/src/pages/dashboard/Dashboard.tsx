import { SignOutButton, useUser } from "@clerk/clerk-react"
import { useUserData } from "@/providers/UserProvider"
import { useJobsQuery } from "@/api/job"
import { useSocket } from "@/providers/SocketProvider"
import { Button } from "@/components/UI/button/Button"
import { Text, Title } from "@/components/UI/text/Text"
import { CreateJobForm } from "@/components/jobs/CreateJobForm"
import { JobsTable } from "@/components/jobs/JobsTable"
import styles from "./dashboard.module.scss"

export function Dashboard() {
  const { user: clerkUser } = useUser()
  const { user: userData } = useUserData()
  const { data: jobs = [], isLoading: jobsLoading } = useJobsQuery()
  const { isConnected } = useSocket()

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <Title level={1} size="3xl">
              Job Dashboard
            </Title>
            <Text size="sm" className={styles.subtitle}>
              Welcome back, {clerkUser?.firstName || userData?.name || "User"}!
            </Text>
          </div>
          <div className={styles.headerRight}>
            <div className={styles.connectionStatus}>
              <span className={`${styles.statusDot} ${isConnected ? styles.connected : styles.disconnected}`} />
              <Text size="sm">{isConnected ? "Connected" : "Disconnected"}</Text>
            </div>
            <SignOutButton>
              <Button>Sign Out</Button>
            </SignOutButton>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Title level={2} size="xl">
              Create New Job
            </Title>
            <Text size="sm" className={styles.sectionDescription}>
              Jobs will run for 10-60 seconds and update in real-time
            </Text>
          </div>
          <CreateJobForm />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Title level={2} size="xl">
              All Jobs
            </Title>
            <Text size="sm" className={styles.sectionDescription}>
              {jobs.length} {jobs.length === 1 ? "job" : "jobs"} total
            </Text>
          </div>
          <JobsTable jobs={jobs} isLoading={jobsLoading} />
        </section>
      </main>
    </div>
  )
}
