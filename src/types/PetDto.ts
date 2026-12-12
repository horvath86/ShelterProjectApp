export type PetDto = {
  id: string
  name: string
  species: string
  breed: string
  ageInMonths: number
  gender: string
  city: string
  description: string
  imageUrl?: string | null
  isAdopted: boolean
  shelterId: string
  shelterName?: string | null
}
