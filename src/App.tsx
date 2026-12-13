import { Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import Navbar from "./components/Navbar"
import RegisterPage from "./pages/RegisterPage"
import PetsPage from "./pages/PetsPage"
import PetDetailsPage from "./pages/PetDetailsPage"
import CreatePetPage from "./pages/CreatePetPage"
import EditPetPage from "./pages/EditPetPage"
import MyApplicationsPage from "./pages/MyApplicationsPage"
import PetApplicationsPage from "./pages/PetApplicationsPage"
import ShelterApplicationPage from "./pages/ShelterApplicationPage"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/pets" element={<PetsPage />} />
        <Route path="/pets/:id" element={<PetDetailsPage />} />
        <Route path="/pets/new" element={<CreatePetPage />} />
        <Route path="/pets/:id/edit" element={<EditPetPage />} />
        <Route path="/my-applications" element={<MyApplicationsPage />} />
        <Route path="/pets/:id/applications" element={<PetApplicationsPage />} />
        <Route path="/shelter/applications" element={<ShelterApplicationPage />} />
        <Route path="/" element={<div className="p-8 text-center">Home / Pets Page Coming Soon</div>} />
      </Routes>
    </>
  )
}
export default App
