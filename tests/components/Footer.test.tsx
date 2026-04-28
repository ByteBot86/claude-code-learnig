import { render, screen } from "@testing-library/react"
import Footer from "@/components/Footer"

describe("Footer", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2024-03-15"))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders a footer element", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
  })

  it("displays the current date formatted as short weekday, month, day and year", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Fri, Mar 15, 2024")
  })

  it("displays the have a great day tagline", () => {
    render(<Footer />)
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Have a great day!")
  })
})
