export const getHeaders = (token?: string) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
})

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (response.status === 204) {
    return {} as T
  }
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || "La requête a échoué")
  }

  return result as T
}

export const apiClient = async <T>(url: string, options: RequestInit): Promise<T> => {
  const response = await fetch(url, options)
  return handleResponse<T>(response)
}