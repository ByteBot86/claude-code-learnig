import styles from "./HeistSummary.module.css"

export interface HeistCounts {
  active: number
  assigned: number
  expired: number
}

export default function HeistSummary({ active, assigned, expired }: HeistCounts) {
  const total = active + assigned + expired

  return (
    <div className={styles.summary}>
      <div className={styles.stat}>
        <span className={styles.value}>{total}</span>
        <span className={styles.label}>Total</span>
      </div>
      <div className={styles.stat}>
        <span className={`${styles.value} ${styles.active}`}>{active}</span>
        <span className={styles.label}>Active</span>
      </div>
      <div className={styles.stat}>
        <span className={`${styles.value} ${styles.assigned}`}>{assigned}</span>
        <span className={styles.label}>Assigned</span>
      </div>
      <div className={styles.stat}>
        <span className={`${styles.value} ${styles.expired}`}>{expired}</span>
        <span className={styles.label}>Expired</span>
      </div>
    </div>
  )
}
