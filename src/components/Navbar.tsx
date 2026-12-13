import { Link } from "react-router-dom"
import { useAccount } from "../hooks/useAccount"
import { useState } from "react"

const Navbar = () => {
  const { currentUser, logoutUser } = useAccount()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logoutUser.mutate()
    setMenuOpen(false)
  }

  return (
    <nav className="relative h-16 flex justify-around pt-1 bg-amber-600">
      <div>
        <div className="flex items-center gap-2 text-center">
          <div className="max-w-6xl p-2 rounded-full bg-amber-100 text-amber-600">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
              <path d="M12 13.5c-2.33 0-4.5 1.67-4.5 3.75 0 1.38 1.12 2.25 2.5 2.25.83 0 1.5-.33 2-.33s1.17.33 2 .33c1.38 0 2.5-.87 2.5-2.25 0-2.08-2.17-3.75-4.5-3.75zM6.5 12c1.1 0 2-1.12 2-2.5S7.6 7 6.5 7s-2 1.12-2 2.5S5.4 12 6.5 12zm11 0c1.1 0 2-1.12 2-2.5S18.6 7 17.5 7s-2 1.12-2 2.5.9 2.5 2 2.5zM9.75 8.5c1.1 0 2-1.23 2-2.75S10.85 3 9.75 3s-2 1.23-2 2.75.9 2.75 2 2.75zm4.5 0c1.1 0 2-1.23 2-2.75S15.35 3 14.25 3s-2 1.23-2 2.75.9 2.75 2 2.75z" />
            </svg>
          </div>
          <Link to="/" className="text-2xl font-bold text-gray-800 hover:cursor-pointer">
            Adopt a Paw
          </Link>
        </div>
      </div>
      <div className=" hidden md:flex gap-6 justify-between items-center">
        <Link className="hover:text-amber-100 text-xl" to="/pets">
          Browse Pets
        </Link>
        {currentUser?.role === "Shelter" && (
          <>
            <Link to="/pets/new" className="hover:text-amber-100 text-xl">
              + Add Pet
            </Link>
            <Link to="/shelter/applications" className="hover:text-amber-100 text-xl">
              Applications
            </Link>
          </>
        )}
        {currentUser?.role === "Adopter" && (
          <Link to="/my-applications" className="hover:text-amber-100 text-xl">
            My Applications
          </Link>
        )}
      </div>
      <div className="hidden md:flex gap-6 items-center justify-between">
        {currentUser ? (
          <>
            <h2 className="text-xl">{currentUser?.displayName}</h2>
            <span className="rounded-full text-xl bg-amber-400 px-1 py-1">{currentUser?.role}</span>
            <button className="text-xl hover:text-amber-400 rounded-2xl hover:cursor-pointer" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <div className="flex gap-6 pr-5">
            <Link className="text-xl hover:text-amber-400" to="/login">
              Log In
            </Link>
            <Link className="text-xl hover:text-amber-400" to="/register">
              Register
            </Link>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden p-2 rounded-lg hover:bg-amber-700 cursor-pointer"
        aria-label="Toggle menu">
        {menuOpen ? "✕" : "☰"}
      </button>
      {menuOpen && (
        <div className=" absolute top-16 right-0 w-56 rounded-bl-xl shadow-lg z-50 md:hidden px-4 pb-4 pt-2 flex flex-col gap-3 border-t border-amber-500 bg-amber-100">
          <Link className="hover:cursor-pointer hover:text-amber-700" to="/pets" onClick={() => setMenuOpen(false)}>
            Browse Pets
          </Link>
          {currentUser?.role === "Shelter" && (
            <Link
              className="hover:cursor-pointer hover:text-amber-700"
              to="/pets/new"
              onClick={() => setMenuOpen(false)}>
              + Add Pet
            </Link>
          )}
          {currentUser?.role === "Adopter" && (
            <Link
              className="hover:cursor-pointer hover:text-amber-700"
              to="/my-applications"
              onClick={() => setMenuOpen(false)}>
              My Applications
            </Link>
          )}

          <div className="pt-2 border-t border-amber-500 flex flex-col gap-2">
            {currentUser ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{currentUser.displayName}</span>
                  <span className="text-xs rounded-full bg-amber-600 px-2 py-0.5">{currentUser.role}</span>
                </div>
                <button
                  onClick={handleLogout}
                  disabled={logoutUser.isPending}
                  className="w-fit px-3 py-1.5 rounded-lg bg-white text-amber-700 font-medium hover:cursor-pointer hover:bg-amber-700 hover:text-white">
                  Log out
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  Log In
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
export default Navbar
