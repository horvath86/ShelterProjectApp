import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { applicationApi } from "../api/applicationApi"

const ShelterApplicationPage = () => {
  const queryClient = useQueryClient()

  const {
    data: apps,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["shelter-applications"],
    queryFn: () => applicationApi.getShelterApplications(),
  })

  const reviewMutation = useMutation({
    mutationFn: ({ applicationId, approved }: { applicationId: string; approved: boolean }) =>
      applicationApi.reviewApplication({ approved }, applicationId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["shelter-applications"] })
      await queryClient.invalidateQueries({ queryKey: ["pets"] })
    },
  })

  if (isLoading) return <p className="text-center py-12 text-gray-600">Loading applications...</p>
  if (isError) return <p className="text-center py-12 text-red-600">Error loading applications.</p>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Adoption Applications</h1>
        <Link to={`/pets`} className="text-amber-700 hover:underline font-medium">
          ← Back to Pets
        </Link>
      </div>

      {apps?.length === 0 ? (
        <p className="text-center py-12 text-gray-500">No pending applications right now.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {apps?.map((app) => (
            <div
              key={app.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-amber-200 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-col gap-1">
                <Link to={`/pets/${app.petId}`} className="text-sm font-semibold text-amber-700 hover:underline w-fit">
                  Pet: {app.petName}
                </Link>
                <p className="text-lg font-bold text-gray-800">
                  {app.adopterName} <span className="text-sm font-normal text-gray-500">({app.adopterEmail})</span>
                </p>
                <p className="text-gray-700 text-sm">{app.message}</p>
                <p className="text-xs text-gray-400">Submitted on {new Date(app.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center gap-2">
                {app.status === "Pending" ? (
                  <>
                    <button
                      onClick={() => reviewMutation.mutate({ applicationId: app.id, approved: true })}
                      disabled={reviewMutation.isPending}
                      className="px-4 py-2 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50 cursor-pointer">
                      Approve
                    </button>
                    <button
                      onClick={() => reviewMutation.mutate({ applicationId: app.id, approved: false })}
                      disabled={reviewMutation.isPending}
                      className="px-4 py-2 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 disabled:opacity-50 cursor-pointer">
                      Reject
                    </button>
                  </>
                ) : (
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      app.status === "Approved" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                    {app.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
export default ShelterApplicationPage
