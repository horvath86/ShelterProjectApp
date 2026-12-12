import { useQuery } from "@tanstack/react-query"
import { petsApi } from "../api/petsApi"
import PetCard from "../components/PetCard"

const PetsPage = () => {
  const {
    data: pets,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pets"],
    queryFn: petsApi.getAllPets,
  })

  if (isLoading) {
    return <p className="text-center py-12 text-gray-600">Loading pets...</p>
  }

  if (isError) {
    return <p className="text-center py-12 text-red-600">Error while loading the pets.</p>
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {pets?.length === 0 ? (
          <p className="text-center py-12 text-gray-500">No pets to display</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets?.map((p) => (
              <PetCard key={p.id} pet={p} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
export default PetsPage
