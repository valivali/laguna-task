import { ReactNode } from "react"
import toast from "react-hot-toast"

export type ToastVariant = "success" | "error" | "loading" | "default"

interface ToastContentProps {
  title: string
  message: string
  variant?: ToastVariant
  icon?: ReactNode
  toastId?: string
  isVisible?: boolean
}

export const ToastContent = ({ title, message, variant = "default", icon, toastId, isVisible = true }: ToastContentProps) => {
  const lines = message
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)

  const defaultIcon =
    variant === "success" ? (
      <span className="toast-icon">✅</span>
    ) : variant === "error" ? (
      <span className="toast-icon">❌</span>
    ) : (
      <span className="toast-icon">ℹ️</span>
    )

  return (
    <div className={`app-toast app-toast--${variant} ${isVisible ? "app-toast--enter" : "app-toast--leave"}`} dir="rtl">
      <button type="button" className="app-toast__close" aria-label="סגירת הודעה" onClick={() => toastId && toast.dismiss(toastId)}>
        ×
      </button>
      <div className="app-toast__layout">
        <div className="app-toast__icon-container">
          <div className="app-toast__icon-box">{icon ?? defaultIcon}</div>
        </div>
        <div className="app-toast__content">
          <div className="app-toast__title">{title}</div>
          <div className="app-toast__message">
            {lines.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
