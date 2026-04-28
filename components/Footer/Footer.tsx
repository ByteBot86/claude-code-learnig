"use client"

import { useState } from "react"
import styles from "./Footer.module.css"

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function Footer() {
  const [date] = useState(() => formatDate(new Date()))

  return (
    <footer className={styles.footer}>
      <p>{date}</p>
      <p className={styles.tagline}>Have a great day!</p>
    </footer>
  )
}
