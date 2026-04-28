import { render, screen } from "@testing-library/react"
import HeistSummary from "@/components/HeistSummary"

describe("HeistSummary", () => {
  it("renders stat labels", () => {
    render(<HeistSummary active={0} assigned={0} expired={0} />)

    expect(screen.getByText("Total")).toBeInTheDocument()
    expect(screen.getByText("Active")).toBeInTheDocument()
    expect(screen.getByText("Assigned")).toBeInTheDocument()
    expect(screen.getByText("Expired")).toBeInTheDocument()
  })

  it("displays individual counts", () => {
    render(<HeistSummary active={3} assigned={5} expired={12} />)

    expect(screen.getByText("3")).toBeInTheDocument()
    expect(screen.getByText("5")).toBeInTheDocument()
    expect(screen.getByText("12")).toBeInTheDocument()
  })

  it("computes total as sum of all counts", () => {
    render(<HeistSummary active={3} assigned={5} expired={12} />)

    expect(screen.getByText("20")).toBeInTheDocument()
  })

  it("shows zero total when all counts are zero", () => {
    render(<HeistSummary active={0} assigned={0} expired={0} />)

    const zeros = screen.getAllByText("0")
    expect(zeros).toHaveLength(4)
  })
})
