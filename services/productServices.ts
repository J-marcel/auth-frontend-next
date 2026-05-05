import { apiClient, handleAxiosError } from "@/lib/apiClient"
import {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from "@/types/productTypes"

export const ProductService = {
  async createProduct(data: CreateProductInput): Promise<Product> {
    try {
      const response = await apiClient.post("/products", data)
      return response.data
    } catch (error) {
      throw handleAxiosError(error)
    }
  },

    async updateProduct(id: number, data: UpdateProductInput): Promise<Product> {
      try {
        const response = await apiClient.put(`/products/${id}`, data)
        return response.data
      } catch (error) {
        throw handleAxiosError(error)
      }
    },

    async deleteProduct(id: number): Promise<void> {
      try {
        await apiClient.delete(`/products/${id}`)
      } catch (error) {
        throw handleAxiosError(error)
      }
    },

    async fetchProducts(): Promise<Product[]> {
      try {
        const response = await apiClient.get("/products")
        return response.data
      } catch (error) {
        throw handleAxiosError(error)
      }
    },
}
