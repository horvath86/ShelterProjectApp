import { useState, type SubmitEvent } from "react"
import { useAccount } from "../hooks/useAccount"
import type { UserRole } from "../types/UserRole"

const RegisterPage = () => {
  const { registerUser } = useAccount()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [role, setRole] = useState<UserRole>("Shelter")
  const [city, setCity] = useState("")

  const userRoles = ["Shelter", "Adopter"]

  const handleRegister = (e: SubmitEvent<HTMLElement>) => {
    e.preventDefault()
    registerUser.mutate({ email, password, displayName, role, city: city.trim() || undefined })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleRegister}
        className="flex flex-col gap-4 bg-white p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-md">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="p-2 rounded-full bg-amber-100 text-amber-600">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
              <path d="M12 13.5c-2.33 0-4.5 1.67-4.5 3.75 0 1.38 1.12 2.25 2.5 2.25.83 0 1.5-.33 2-.33s1.17.33 2 .33c1.38 0 2.5-.87 2.5-2.25 0-2.08-2.17-3.75-4.5-3.75zM6.5 12c1.1 0 2-1.12 2-2.5S7.6 7 6.5 7s-2 1.12-2 2.5S5.4 12 6.5 12zm11 0c1.1 0 2-1.12 2-2.5S18.6 7 17.5 7s-2 1.12-2 2.5.9 2.5 2 2.5zM9.75 8.5c1.1 0 2-1.23 2-2.75S10.85 3 9.75 3s-2 1.23-2 2.75.9 2.75 2 2.75zm4.5 0c1.1 0 2-1.23 2-2.75S15.35 3 14.25 3s-2 1.23-2 2.75.9 2.75 2 2.75z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Register new user</h1>
        </div>
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="TextInput"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="TextInput"
        />
        <input
          required
          type="text"
          placeholder="Display name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="TextInput"
        />
        <div className="flex border border-amber-400 focus-within:border-amber-600 rounded-md" px-2 py-1>
          <label>Role: </label>
          <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="outline-none w-full">
            {userRoles.map((ur) => (
              <option key={ur} value={ur}>
                {ur}
              </option>
            ))}
          </select>
        </div>
        <input
          type="text"
          placeholder="City (optional)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="TextInput"
        />
        {registerUser.isError && (
          <p className="text-red-600">
            Registration failed. Make sure your password has uppercase, lowercase, a number, and a symbol.
          </p>
        )}
        <button
          type="submit"
          disabled={registerUser.isPending}
          className="bg-amber-500 hover:bg-amber-600 hover:text-white hover:cursor-pointer rounded-md px-6 py-2.5">
          {registerUser.isPending ? "Registering user..." : "Register"}
        </button>
      </form>
    </div>
  )
}
export default RegisterPage
