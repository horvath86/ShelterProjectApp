import type { ApplicationStatus } from "./ApplicationStatus"

export type AdoptionApplication = {
  id: string
  petId: string
  petName: string
  adopterId: string
  adopterName: string
  adopterEmail: string
  message: string
  status: ApplicationStatus
  createdAt: string
}
