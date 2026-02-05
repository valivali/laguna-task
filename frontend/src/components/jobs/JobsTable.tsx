import type { Job, JobStatus } from "@/types/job"
import { Text } from "@/components/UI/text/Text"
import styles from "./JobsTable.module.scss"

interface JobsTableProps {
  jobs: Job[]
  isLoading: boolean
}

export function JobsTable({ jobs, isLoading }: JobsTableProps) {
  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Text>Loading jobs...</Text>
      </div>
    )
  }

  if (jobs.length === 0) {
    return (
      <div className={styles.empty}>
        <Text>No jobs yet. Create your first job to get started!</Text>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Created</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id} className={styles.row}>
                <td data-label="ID">
                  <span className={styles.jobId}>{job.id.slice(0, 8)}...</span>
                </td>
                <td data-label="Status">
                  <span className={`${styles.status} ${styles[`status${job.status}`]}`}>{job.status}</span>
                </td>
                <td data-label="Progress">
                  <div className={styles.progressContainer}>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} style={{ width: `${job.progress}%` }} />
                    </div>
                    <span className={styles.progressText}>{job.progress}%</span>
                  </div>
                </td>
                <td data-label="Created">
                  <span className={styles.date}>{new Date(job.createdAt).toLocaleString()}</span>
                </td>
                <td data-label="Result">
                  <span className={styles.result}>{job.result || "-"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
