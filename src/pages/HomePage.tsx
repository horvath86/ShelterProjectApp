import { Link } from "react-router-dom"
import { useAccount } from "../hooks/useAccount"

const HomePage = () => {
  const { currentUser } = useAccount()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="flex flex-col gap-4 bg-white p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-xl">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="p-2 rounded-full bg-amber-100 text-amber-600">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
              <path d="M12 13.5c-2.33 0-4.5 1.67-4.5 3.75 0 1.38 1.12 2.25 2.5 2.25.83 0 1.5-.33 2-.33s1.17.33 2 .33c1.38 0 2.5-.87 2.5-2.25 0-2.08-2.17-3.75-4.5-3.75zM6.5 12c1.1 0 2-1.12 2-2.5S7.6 7 6.5 7s-2 1.12-2 2.5S5.4 12 6.5 12zm11 0c1.1 0 2-1.12 2-2.5S18.6 7 17.5 7s-2 1.12-2 2.5.9 2.5 2 2.5zM9.75 8.5c1.1 0 2-1.23 2-2.75S10.85 3 9.75 3s-2 1.23-2 2.75.9 2.75 2 2.75zm4.5 0c1.1 0 2-1.23 2-2.75S15.35 3 14.25 3s-2 1.23-2 2.75.9 2.75 2 2.75z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Find Your New Best Friend</h1>
        </div>
        <div className="flex flex-col items-center justify-center gap-4">
          <Link to="/pets" className="px-5 py-2.5 rounded-xl bg-amber-600 text-white font-medium hover:bg-amber-700">
            Browse Available Pets
          </Link>
          {!currentUser && (
            <Link
              className="px-5 py-2.5 rounded-xl border border-amber-600 text-amber-700 font-medium hover:bg-amber-50"
              to="/register">
              Join as Adopter or Shelter
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl sm:flex-row">
          <div className="border border-amber-500 rounded-xl px-2 py-2">
            <p className="font-semibold">Browse Pets: </p>Explore dogs and cats listed by local animal shelters.
          </div>
          <div className="border border-amber-500 rounded-xl px-2 py-2">
            <p className="font-semibold"> Apply Online: </p>Send a quick message introducing yourself and your home.
          </div>
          <div className="border border-amber-500 rounded-xl px-2 py-2">
            <p className="font-semibold">Track Your Status: </p>Follow your application in real time and see right away
            when a shelter approves it.
          </div>
        </div>
      </div>
    </div>
  )
}
export default HomePage
