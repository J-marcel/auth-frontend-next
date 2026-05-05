import { apiClient, handleAxiosError } from "@/lib/apiClient"
import { Brand, CreateBrandInput } from "@/types/brandTypes"

export const BrandService = {
  async createBrand(data: CreateBrandInput): Promise<Brand> {
    try {
      const response = await apiClient.post("/brands", data)
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async updateBrand(id: number, data: CreateBrandInput): Promise<Brand> {
    try {
      const response = await apiClient.put(`/brands/${id}`, data)
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async deleteBrand(id: number): Promise<void> {
    try {
      await apiClient.delete(`/brands/${id}`)
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async fetchBrands(): Promise<Brand[]> {
    try {
      const response = await apiClient.get("/brands")
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },
}
