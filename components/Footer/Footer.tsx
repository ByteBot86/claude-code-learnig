"use client"

import { useState, useEffect } from "react"
import styles from "./Footer.module.css"

export default function Footer() {
  const [date, setDate] = useState<string | null>(null)

  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    )
  }, [])

  if (!date) return null

  return <footer className={styles.footer}>{date}</footer>
}
