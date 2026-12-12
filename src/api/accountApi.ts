import agent from "./agent"
import type { UserDto } from "../types/UserDto"
import type { UserRole } from "../types/UserRole"

export type RegisterRequest = {
  email: string
  password: string
  displayName: string
  role: UserRole
  city?: string
}

export type LoginRequest = {
  email: string
  password: string
}

export const accountApi = {
  register: async (data: RegisterRequest) => {
    const response = await agent.post("/account/register", data)
    return response.data
  },

  login: async (data: LoginRequest) => {
    // we are using session cookies
    const response = await agent.post("/login?useCookies=true", data)
    return response.data
  },

  getUserInfo: async () => {
    const response = await agent.get<UserDto>("/account/user-info")
    return response.data
  },

  logout: async () => {
    await agent.post("/account/logout")
  },
}
