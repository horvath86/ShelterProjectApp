import type { AdoptionApplication } from "../types/AdoptionApplication"
import agent from "./agent"

export type CreateApplicationRequest = {
  petId: string
  message: string
}

export type ReviewApplicationRequest = {
  approved: boolean
}

export const applicationApi = {
  apply: async (data: CreateApplicationRequest) => {
    const response = await agent.post("/applications", data)
    return response.data
  },
  getMyApplications: async () => {
    const response = await agent.get<AdoptionApplication[]>("/applications/my")
    return response.data
  },
  getPetApplication: async (petId: string) => {
    const response = await agent.get<AdoptionApplication[]>(`/applications/pet/${petId}`)
    return response.data
  },
  reviewApplication: async (data: ReviewApplicationRequest, id: string) => {
    const response = await agent.put(`/applications/${id}/review`, data)
    return response.data
  },
  getShelterApplications: async () => {
    const response = await agent.get<AdoptionApplication[]>("/applications/shelter")
    return response.data
  },
}
