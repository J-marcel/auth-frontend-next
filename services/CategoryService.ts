import { apiClient, handleAxiosError } from "@/lib/apiClient"
import {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/types/categoryType"

export const CategoryService = {
  async createCategory(data: CreateCategoryInput): Promise<Category> {
    try {
      const response = await apiClient.post("/categories", data)
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async updateCategory(
    id: number,
    data: UpdateCategoryInput
  ): Promise<Category> {
    try {
      const response = await apiClient.put(`/categories/${id}`, data)
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async deleteCategory(id: number): Promise<void> {
    try {
      await apiClient.delete(`/categories/${id}`)
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

  async fetchCategories(): Promise<Category[]> {
    try {
      const response = await apiClient.get("/categories")
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },
}