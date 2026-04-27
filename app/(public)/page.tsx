// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Tiny missions. Big office mischief.</div>
        <p>
          Welcome to Pocket Heist — the game where your coworkers are the mark
          and the break room is your battleground. Complete sneaky micro-missions,
          earn street cred, and prove you&apos;re the most cunning operative in the office.
        </p>
        <p>
          New heists drop every day. Will you answer the call?
        </p>
      </div>
    </div>
  )
}
