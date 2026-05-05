import {
  AuthResponse,
  LoginFormData,
  UpdateFormData,
  User,
  RegisterFormInput,
} from "@/types/authTypes"

const API_URL = process.env.NEXT_PUBLIC_API_URL

export const AuthService = {
  register: async (data: RegisterFormInput): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...data, role: "USER" }),
    })
    const result = await response.json()
    if (!response.ok) {
      throw new Error(result.message || "L'inscription a échoué")
    }

    return result
  },

  login: async (data: LoginFormData): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || "La connexion a échoué")
    }

    return result
  },

  updateUser: async (
    userId: number,
    token: string,
    data: UpdateFormData
  ): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || "La mise à jour a échoué")
    }

    return result
  },

  getProfile: async (userId: number, token: string): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch profile")
    }

    return result
  },
}
