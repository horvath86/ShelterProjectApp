import { useState, type SubmitEvent } from "react"
import { petsApi } from "../api/petsApi"
import { useQueryClient, useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import type { PetDto } from "../types/PetDto"

const CreatePetPage = () => {
  const genderArray = ["Male", "Female"]
  const speciesArray = ["Dog", "Cat"]

  const [name, setName] = useState("")
  const [species, setSpecies] = useState("Dog")
  const [breed, setBreed] = useState("")
  const [ageInMonths, setAgeInMonths] = useState<number>(0)
  const [gender, setGender] = useState("Male")
  const [city, setCity] = useState("")
  const [description, setDescription] = useState("")
  const [photo, setPhoto] = useState<File | null>(null)

  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: () =>
      petsApi.createPet({
        name,
        species,
        breed,
        ageInMonths,
        gender,
        city: city.trim(),
        description,
      }),
    onSuccess: async (createdPet: PetDto) => {
      if (photo) {
        await petsApi.uploadPhoto(createdPet.id, photo)
      }
      await queryClient.invalidateQueries({ queryKey: ["pets"] })
      navigate(`/pets/${createdPet.id}`)
    },
  })

  const handleCreatePet = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    createMutation.mutate()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleCreatePet}
        className="flex flex-col mx-auto mt-3 border border-amber-700 gap-4 bg-white p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-md">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="p-2 rounded-full bg-amber-100 text-amber-600">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
              <path d="M12 13.5c-2.33 0-4.5 1.67-4.5 3.75 0 1.38 1.12 2.25 2.5 2.25.83 0 1.5-.33 2-.33s1.17.33 2 .33c1.38 0 2.5-.87 2.5-2.25 0-2.08-2.17-3.75-4.5-3.75zM6.5 12c1.1 0 2-1.12 2-2.5S7.6 7 6.5 7s-2 1.12-2 2.5S5.4 12 6.5 12zm11 0c1.1 0 2-1.12 2-2.5S18.6 7 17.5 7s-2 1.12-2 2.5.9 2.5 2 2.5zM9.75 8.5c1.1 0 2-1.23 2-2.75S10.85 3 9.75 3s-2 1.23-2 2.75.9 2.75 2 2.75zm4.5 0c1.1 0 2-1.23 2-2.75S15.35 3 14.25 3s-2 1.23-2 2.75.9 2.75 2 2.75z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Register new pet</h1>
        </div>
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
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          className="bg-amber-300 rounded-sm px-1 py-1 hover:cursor-pointer"
        />
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="bg-amber-500 hover:bg-amber-600 hover:text-white hover:cursor-pointer disabled:opacity-50 rounded-md px-6 py-2.5">
          {createMutation.isPending ? "Registering..." : "Register pet"}
        </button>
      </form>
    </div>
  )
}
export default CreatePetPage
