export type UserRole = "ADMIN" | "USER"

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  name: string
  email: string
  password: string
  role: UserRole
}

export interface UpdateFormData {
  name?: string
  email?: string
}

export interface AuthResponse {
  user: Omit<User, "password">
  access_token: string
}

export interface RegisterFormInput {
  name: string
  email: string
  password: string
}
export interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  login: (data: LoginFormData) => Promise<void>
  register: (data: RegisterFormInput) => Promise<void>
  logout: () => void
  clearError: () => void
  updateUser: (data: UpdateFormData) => void
  setUser: (user: User) => void
}
