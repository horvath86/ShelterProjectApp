import { useQuery } from "@tanstack/react-query"
import { petsApi } from "../api/petsApi"
import PetCard from "../components/PetCard"
import { useState } from "react"
import FilterBar from "../components/FilterBar"

const PetsPage = () => {
  const [city, setCity] = useState("")
  const [species, setSpecies] = useState("All")
  const [onlyAvailable, setOnlyAvailable] = useState(true)

  const handleReset = () => {
    setSpecies("All")
    setCity("")
    setOnlyAvailable(true)
  }

  const {
    data: pets,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pets"],
    queryFn: petsApi.getAllPets,
  })

  const filteredPets = pets?.filter((p) => {
    const matchesSpecies = species === "All" || p.species.toLowerCase() === species.toLowerCase()
    const matchesCity = !city.trim() || p.city.toLowerCase().includes(city.trim().toLowerCase())
    const matchesAvailability = !onlyAvailable || !p.isAdopted
    return matchesSpecies && matchesCity && matchesAvailability
  })

  if (isLoading) {
    return <p className="text-center py-12 text-gray-600">Loading pets...</p>
  }

  if (isError) {
    return <p className="text-center py-12 text-red-600">Error while loading the pets.</p>
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <FilterBar
        species={species}
        onSpeciesChange={setSpecies}
        city={city}
        onCityChange={setCity}
        onlyAvailable={onlyAvailable}
        onOnlyAvailableChange={setOnlyAvailable}
        onReset={handleReset}
      />
      {filteredPets?.length === 0 ? (
        <p className="text-center py-12 text-gray-500">No pets match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPets?.map((p) => (
            <PetCard key={p.id} pet={p} />
          ))}
        </div>
      )}
    </div>
  )
}
export default PetsPage
