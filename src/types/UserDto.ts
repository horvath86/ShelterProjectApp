import type { UserRole } from "./UserRole"

export type UserDto = {
  id: string
  displayName: string
  email: string
  role: UserRole
  city?: string | null
}
