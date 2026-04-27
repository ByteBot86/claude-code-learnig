import { render, screen, fireEvent } from "@testing-library/react"
import AuthForm from "@/components/AuthForm"

describe("AuthForm - login", () => {
  it("renders email and password fields", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
  })

  it("password field is hidden by default", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByLabelText(/^password$/i)).toHaveAttribute("type", "password")
  })

  it("toggle button reveals the password", () => {
    render(<AuthForm type="login" />)
    const toggle = screen.getByRole("button", { name: /show password/i })
    fireEvent.click(toggle)
    expect(screen.getByLabelText(/^password$/i)).toHaveAttribute("type", "text")
  })

  it("renders a Log In submit button", () => {
    render(<AuthForm type="login" />)
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument()
  })

  it("renders a link to the signup page", () => {
    render(<AuthForm type="login" />)
    const link = screen.getByRole("link", { name: /sign up/i })
    expect(link).toHaveAttribute("href", "/signup")
  })

  it("logs email and password to console on submit", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {})
    render(<AuthForm type="login" />)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@example.com" } })
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "secret" } })
    fireEvent.submit(screen.getByRole("form"))
    expect(spy).toHaveBeenCalledWith("Login submitted", { email: "test@example.com", password: "secret" })
    spy.mockRestore()
  })
})

describe("AuthForm - signup", () => {
  it("renders a Sign Up submit button", () => {
    render(<AuthForm type="signup" />)
    expect(screen.getByRole("button", { name: /sign up/i })).toBeInTheDocument()
  })

  it("renders a link to the login page", () => {
    render(<AuthForm type="signup" />)
    const link = screen.getByRole("link", { name: /log in/i })
    expect(link).toHaveAttribute("href", "/login")
  })

  it("logs email and password to console on submit", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {})
    render(<AuthForm type="signup" />)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "new@example.com" } })
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "pass123" } })
    fireEvent.submit(screen.getByRole("form"))
    expect(spy).toHaveBeenCalledWith("Signup submitted", { email: "new@example.com", password: "pass123" })
    spy.mockRestore()
  })
})
