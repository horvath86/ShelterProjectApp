import { Navigate, Outlet } from "react-router-dom"
import { useAccount } from "../hooks/useAccount"
import type { UserRole } from "../types/UserRole"

type Props = {
  allowedRole: UserRole
}

const ProtectedRoute = ({ allowedRole }: Props) => {
  const { currentUser, loadingUserInfo } = useAccount()

  if (loadingUserInfo) return <p className="text-center py-12 text-gray-600">Checking permissions...</p>

  if (!currentUser) return <Navigate to="/login" replace />

  if (allowedRole && currentUser.role !== allowedRole) return <Navigate to="/pets" replace />

  return <Outlet />
}
export default ProtectedRoute
