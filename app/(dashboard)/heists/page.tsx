import HeistSummary from "@/components/HeistSummary"

export default function HeistsPage() {
  return (
    <div className="page-content">
      <HeistSummary active={3} assigned={5} expired={12} />
      <div className="active-heists">
        <h2>Your Active Heists</h2>
      </div>
      <div className="assigned-heists">
        <h2>Heists You've Assigned</h2>
      </div>
      <div className="expired-heists">
        <h2>All Expired Heists</h2>
      </div>
    </div>
  )
}
