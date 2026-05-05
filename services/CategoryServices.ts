import { apiClient, getHeaders } from "@/helper/Helper"
import {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/types/categoryType"

const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined")
}


export const CategoryServices = {
 createCategory: (data: CreateCategoryInput, token: string) =>
    apiClient<Category>("/categories", {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }),

  updateCategory: (id: number, data: UpdateCategoryInput, token: string) =>
    apiClient<Category>(`/categories/${id}`, {
      method: "PUT",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }),

  deleteCategory: (id: number, token: string) =>
    apiClient<void>(`/categories/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }),
  fetchCategories: () =>
    apiClient<Category[]>(`/categories`, {
      method: "GET",
      headers: getHeaders(),
    }),
}
