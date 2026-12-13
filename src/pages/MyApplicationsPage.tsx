import { useQuery } from "@tanstack/react-query"
import { applicationApi } from "../api/applicationApi"
import { Link } from "react-router-dom"

const MyApplicationsPage = () => {
  const {
    data: apps,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-applications"],
    queryFn: applicationApi.getMyApplications,
  })

  if (isLoading) return <p className="text-center py-12 text-gray-600">Loading applications...</p>
  if (isError) return <p className="text-center py-12 text-red-600">Error loading your applications.</p>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Applications</h1>

      {apps?.length === 0 ? (
        <p className="text-center py-12 text-gray-500">
          You have not applied for any pets yet.
          <Link to="/pets" className="text-amber-600 underline font-medium">
            Browse available pets
          </Link>
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {apps?.map((app) => (
            <div
              key={app.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-amber-200 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-col gap-1">
                <Link to={`/pets/${app.petId}`} className="text-xl font-bold text-amber-700 hover:underline w-fit">
                  {app.petName}
                </Link>
                <p className="text-gray-700 text-sm">{app.message}</p>
                <p className="text-xs text-gray-400">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
              </div>

              <span
                className={`w-fit text-xs font-semibold px-3 py-1 rounded-full ${
                  app.status === "Approved"
                    ? "bg-green-100 text-green-700"
                    : app.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-800"
                }`}>
                {app.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyApplicationsPage
