import { Link } from "react-router-dom"
import type { PetDto } from "../types/PetDto"

type Props = {
  pet: PetDto
}

const PetCard = ({ pet }: Props) => {
  return (
    <div className="flex flex-col rounded-xl border border-amber-500 px-3 py-3 shadow-sm overflow-hidden hover:shadow-lg transition">
      <div>
        <img
          src={pet.imageUrl || "https://placehold.co/600x400/FEF3C7/D97706?text=No+Photo"}
          alt={pet.name}
          className="w-full h-56 object-cover rounded-md overflow-hidden"
        />
      </div>
      <div className="flex flex-col">
        <p className="text-xl font-semibold text-gray-700">Name: {pet.name}</p>
        <span
          className={`w-fit text-xs font-semibold px-2.5 py-1 rounded-full ${
            pet.isAdopted ? "bg-gray-200 text-gray-700" : "bg-green-100 text-green-700"
          }`}>
          {pet.isAdopted ? "Adopted" : "Available"}
        </span>
        <p className=" text-gray-700">Species: {pet.species}</p>
        <p className=" text-gray-700">Breed: {pet.breed}</p>
        <p className=" text-gray-700">{pet.ageInMonths} months</p>
        <p className=" text-gray-700">City: {pet.city}</p>
        <p className=" text-gray-700">Shelter name: {pet.shelterName}</p>
      </div>
      <div className="flex justify-center mt-2">
        <Link className="border border-amber-600 bg-amber-600 rounded-xl px-3 py-2" to={`/pets/${pet.id}`}>
          Pet details
        </Link>
      </div>
    </div>
  )
}
export default PetCard
