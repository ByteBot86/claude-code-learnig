import styles from "./Footer.module.css"

export default function Footer() {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <footer className={styles.footer} suppressHydrationWarning>
      {date}
    </footer>
  )
}
