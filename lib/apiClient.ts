import axios from "axios"

const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  throw new Error("API_URL non définie")
}

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token") // ou Zustand

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

export const handleAxiosError = (error: any) => {
  if (error.response) {
    return {
      message: error.response.data?.message || "Erreur serveur",
      status: error.response.status,
      data: error.response.data,
    }
  }

  if (error.request) {
    return {
      message: "Pas de réponse du serveur",
    }
  }

  return {
    message: error.message || "Erreur inconnue",
  }
}