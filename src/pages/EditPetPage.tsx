import { useState, type SubmitEvent } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"
import { petsApi } from "../api/petsApi"
import type { PetDto } from "../types/PetDto"

const EditPetForm = ({ pet }: { pet: PetDto }) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const genderArray = ["Male", "Female"]
  const speciesArray = ["Dog", "Cat"]

  const [name, setName] = useState(pet.name)
  const [species, setSpecies] = useState(pet.species)
  const [breed, setBreed] = useState(pet.breed)
  const [ageInMonths, setAgeInMonths] = useState<number>(pet.ageInMonths)
  const [gender, setGender] = useState(pet.gender)
  const [city, setCity] = useState(pet.city)
  const [description, setDescription] = useState(pet.description)
  const [isAdopted, setIsAdopted] = useState(pet.isAdopted)
  const [photo, setPhoto] = useState<File | null>(null)

  const updateMutation = useMutation({
    mutationFn: () =>
      petsApi.updatePet(
        {
          name,
          species,
          breed,
          ageInMonths,
          gender,
          city: city.trim(),
          description,
          imageUrl: pet.imageUrl,
          isAdopted,
        },
        pet.id,
      ),
    onSuccess: async () => {
      if (photo) {
        await petsApi.uploadPhoto(pet.id, photo)
      }
      await queryClient.invalidateQueries({ queryKey: ["pets"] })
      navigate(`/pets/${pet.id}`)
    },
  })

  const handleEditPet = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    updateMutation.mutate()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleEditPet}
        className="flex flex-col mx-auto mt-3 border border-amber-700 gap-4 bg-white p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800">Edit {pet.name}</h1>

        <input
          required
          type="text"
          placeholder="Enter pet name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="TextInput"
        />
        <div className="flex border border-amber-400 focus-within:border-amber-600 rounded-md px-2 py-1">
          <label className="text-gray-500 pl-2">Species: </label>
          <select value={species} onChange={(e) => setSpecies(e.target.value)} className="outline-none w-full">
            {speciesArray.map((s) => (
              <option value={s} key={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <input
          required
          type="text"
          placeholder="Enter breed"
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
          className="TextInput"
        />
        <input
          required
          type="number"
          min={0}
          placeholder="Age in months"
          value={ageInMonths}
          onChange={(e) => setAgeInMonths(Number(e.target.value))}
          className="TextInput"
        />
        <div className="flex border border-amber-400 focus-within:border-amber-600 rounded-md px-2 py-1">
          <label className="text-gray-500 pl-2">Gender: </label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="outline-none w-full">
            {genderArray.map((g) => (
              <option value={g} key={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <input
          required
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="TextInput"
        />
        <textarea
          required
          rows={5}
          placeholder="Enter pet description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="TextInput"
        />

        <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isAdopted}
            onChange={(e) => setIsAdopted(e.target.checked)}
            className="accent-amber-600 w-4 h-4"
          />
          Adopted
        </label>

        <div className="flex flex-col gap-1">
          <span className="text-sm text-gray-500">Replace photo (optional):</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
            className="bg-amber-300 rounded-sm px-1 py-1 hover:cursor-pointer"
          />
        </div>

        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="bg-amber-500 hover:bg-amber-600 hover:text-white hover:cursor-pointer disabled:opacity-50 rounded-md px-6 py-2.5">
          {updateMutation.isPending ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  )
}

const EditPetPage = () => {
  const { id } = useParams<{ id: string }>()

  const {
    data: pet,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pets", id],
    queryFn: () => petsApi.getById(id!),
    enabled: !!id,
  })

  if (isLoading) return <p className="text-center py-12">Loading pet...</p>
  if (isError || !pet) return <p className="text-center py-12 text-red-600">Pet not found.</p>

  return <EditPetForm key={pet.id} pet={pet} />
}

export default EditPetPage
