import React from "react"
import styles from "./button.module.scss"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
}

export const Button = ({ children, className, variant = "primary", size = "md", ...props }: ButtonProps) => {
  const classes = [styles.button, styles[`button--${variant}`], styles[`button--${size}`], className].filter(Boolean).join(" ")

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
