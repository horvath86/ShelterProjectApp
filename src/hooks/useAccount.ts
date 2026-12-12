import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { accountApi, type LoginRequest, type RegisterRequest } from "../api/accountApi"

export const useAccount = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  //fetch logged in user
  const { data: currentUser, isLoading: loadingUserInfo } = useQuery({
    queryKey: ["user"],
    queryFn: accountApi.getUserInfo,
    retry: false,
    staleTime: 1000 * 60 * 5, //fresh for 5 minutes
  })

  const loginUser = useMutation({
    mutationFn: (creds: LoginRequest) => accountApi.login(creds),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] })
      navigate("/")
    },
  })

  const registerUser = useMutation({
    mutationFn: (data: RegisterRequest) => accountApi.register(data),
    onSuccess: () => {
      navigate("/login")
    },
  })

  const logoutUser = useMutation({
    mutationFn: accountApi.logout,
    onSuccess: () => {
      queryClient.setQueryData(["user"], null)
      queryClient.removeQueries({ queryKey: ["user"] })
      navigate("/")
    },
  })

  return {
    currentUser,
    loadingUserInfo,
    loginUser,
    registerUser,
    logoutUser,
  }
}
