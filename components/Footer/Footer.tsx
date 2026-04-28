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
      <span>&copy; {new Date().getFullYear()} acme. All rights reserved.</span>
      <span>{date}</span>
    </footer>
  )
}
