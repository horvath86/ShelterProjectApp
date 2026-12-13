import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { petsApi } from "../api/petsApi"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAccount } from "../hooks/useAccount"
import { applicationApi } from "../api/applicationApi"
import { useState } from "react"

const PetDetailsPage = () => {
  const { id } = useParams<{ id: string }>()

  const { currentUser } = useAccount()

  const [showApplyForm, setShowApplyForm] = useState(false)
  const [message, setMessage] = useState("")

  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const applyMutation = useMutation({
    mutationFn: () => applicationApi.apply({ petId: id!, message }),
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["my-applications"] })
      setShowApplyForm(false)
      navigate("/my-applications")
    },
  })

  const deleteMutation = useMutation({
    mutationFn: () => petsApi.deletePet(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pets"] })
      navigate("/pets")
    },
  })

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this pet?")) deleteMutation.mutate()
  }

  const {
    data: pet,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pets", id],
    queryFn: () => petsApi.getById(id!),
    enabled: !!id, // Only run the query once id is defined
  })

  if (isLoading) return <p className="text-center py-12">Loading pet details...</p>
  if (isError || !pet) return <p className="text-center py-12 text-red-600">Pet not found.</p>

  return (
    <>
      <div className="flex flex-col border border-amber-600 rounded-xl mx-auto my-6 p-4 sm:p-6 gap-4 w-full max-w-3xl">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-around gap-6">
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
            <p className=" text-gray-700">Gender: {pet.gender}</p>
            <p className=" text-gray-700">{pet.ageInMonths} months</p>
            <p className=" text-gray-700">City: {pet.city}</p>
            <p className=" text-gray-700">Shelter name: {pet.shelterName}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex justify-center">
            <p className=" text-gray-700">Description: {pet.description}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pb-4">
            {currentUser?.role === "Adopter" && !pet.isAdopted && (
              <button
                onClick={() => setShowApplyForm(!showApplyForm)}
                className="px-4 py-2 rounded-xl bg-amber-600 text-white hover:bg-amber-700 cursor-pointer">
                Apply for adoption
              </button>
            )}

            {currentUser?.id === pet.shelterId && (
              <>
                <Link
                  to={`/pets/${pet.id}/edit`}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600">
                  Edit pet
                </Link>
                <Link
                  to={`/pets/${pet.id}/applications`}
                  className="px-4 py-2 rounded-xl bg-amber-100 text-amber-800 hover:bg-amber-200">
                  View Applications
                </Link>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 cursor-pointer">
                  Delete pet
                </button>
              </>
            )}
            {currentUser?.role === "Shelter" && currentUser.id !== pet.shelterId && (
              <p className="text-amber-800 text-sm">This pet does not belong to your shelter.</p>
            )}
          </div>
        </div>
        {showApplyForm && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              applyMutation.mutate()
            }}
            className="w-full flex flex-col gap-3 mt-2 border-t border-amber-200 pt-4">
            <textarea
              required
              rows={4}
              placeholder="Tell the shelter about your home and experience with pets..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="TextInput"
            />
            {applyMutation.isError && (
              <p className="text-red-500">Could not submit application. You may have already applied for this pet.</p>
            )}
            <div className="flex justify-around">
              <button
                disabled={applyMutation.isPending}
                className="bg-amber-600 px-2 py-2 rounded-md hover:cursor-pointer"
                type="submit">
                {applyMutation.isPending ? "Submitting..." : "Apply"}
              </button>
              <button
                className="border border-amber-600 px-2 py-2 rounded-md hover:cursor-pointer"
                type="button"
                onClick={() => setShowApplyForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  )
}
export default PetDetailsPage
