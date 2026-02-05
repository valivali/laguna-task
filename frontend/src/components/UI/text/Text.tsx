import styles from "./text.module.scss"
import type { SubtitleProps, TextProps, TitleProps } from "./text.types"

export const Text = ({ children, className, size, variant = "span" }: TextProps) => {
  const Tag = (variant === "caption" ? "span" : variant) as React.ElementType
  const sizeClass = size ? `text--${size}` : undefined
  const classes = [styles.text, sizeClass && styles[sizeClass], className].filter(Boolean).join(" ")

  return <Tag className={classes}>{children}</Tag>
}

export const Title = ({ children, className, size, level = 1 }: TitleProps) => {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  const sizeClass = size ? `title--${size}` : undefined
  const classes = [styles.title, sizeClass && styles[sizeClass], className].filter(Boolean).join(" ")

  return <Tag className={classes}>{children}</Tag>
}

export const Subtitle = ({ children, className, size, variant = "div" }: SubtitleProps) => {
  const Tag = variant as "div" | "span" | "p"
  const sizeClass = size ? `subtitle--${size}` : undefined
  const classes = [styles.subtitle, sizeClass && styles[sizeClass], className].filter(Boolean).join(" ")

  return <Tag className={classes}>{children}</Tag>
}
