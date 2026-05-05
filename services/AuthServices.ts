import {
  AuthResponse,
  LoginFormData,
  RegisterFormData,
  UpdateFormData,
  User,
} from "@/types/authTypes"

const API_URL = process.env.NEXT_PUBLIC_API_URL

const handleResponse = async <T>(response: Response): Promise<T> => {
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || "La requête a échoué")
  }

  return result
}

export const AuthServices = {
  register: async (data: RegisterFormData): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    return handleResponse<AuthResponse>(response)
  },

  login: async (data: LoginFormData): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    return handleResponse<AuthResponse>(response)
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

    return handleResponse<User>(response)
  },

  getProfile: async (userId: number, token: string): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    return handleResponse<User>(response)
  },

  logout: async () => {
    localStorage.removeItem("token")
  },
}
