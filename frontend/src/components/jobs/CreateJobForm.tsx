import { useState } from "react"
import { useCreateJobMutation } from "@/api/job"
import { Button } from "@/components/UI/button/Button"
import toast from "react-hot-toast"
import styles from "./CreateJobForm.module.scss"

export function CreateJobForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const createJobMutation = useCreateJobMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)

    try {
      await createJobMutation.mutateAsync({})
      toast.success("Job created successfully!")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create job")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create New Job"}
      </Button>
    </form>
  )
}
