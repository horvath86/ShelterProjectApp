import type { PetDto } from "../types/PetDto"
import agent from "./agent"

export type CreatePetRequest = {
  name: string
  species: string
  breed: string
  ageInMonths: number
  gender: string
  city: string
  description: string
}

export type EditPetRequest = {
  name: string
  species: string
  breed: string
  ageInMonths: number
  gender: string
  city: string
  description: string
  imageUrl?: string | null
  isAdopted: boolean
}

export const petsApi = {
  getAllPets: async () => {
    const response = await agent.get<PetDto[]>("/pets")
    return response.data
  },
  getById: async (id: string) => {
    const response = await agent.get<PetDto>(`/pets/${id}`)
    return response.data
  },
  createPet: async (data: CreatePetRequest) => {
    const response = await agent.post("/pets", data)
    return response.data
  },
  updatePet: async (data: EditPetRequest, id: string) => {
    const response = await agent.put<PetDto>(`/pets/${id}`, data)
    return response.data
  },
  deletePet: async (id: string) => {
    const response = await agent.delete(`/pets/${id}`)
    return response.data
  },
  uploadPhoto: async (id: string, file: File) => {
    const formData = new FormData()
    formData.append("file", file)
    const response = await agent.post<string>(`/pets/${id}/photo`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return response.data
  },
}
