import { Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<div className="p-8 text-center">Home / Pets Page Coming Soon</div>} />
      </Routes>
    </>
  )
}
export default App
