export interface Category {
  id: number
  name: string
  image: string | null
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CreateCategoryInput {
  name: string
  image?: string | null
  description?: string
}

export type UpdateCategoryInput = Partial<CreateCategoryInput>

export interface CategoryState {
  categories: Category[]

  isFetching: boolean
  isCreating: boolean
  isUpdating: boolean
  isDeleting: boolean

  error: string | null

  fetchCategories: () => Promise<void>
  createCategory: (data: CreateCategoryInput) => Promise<Category>
  updateCategory: (id: number, data: UpdateCategoryInput) => Promise<Category>
  deleteCategory: (id: number) => Promise<void>
}

// export const useCategoryStore = create<CategoryState>()((set) => ({
//   categories: [],
//   isLoading: false,
//   error: null,
//   fetchCategories: async () => {
//     set({ isLoading: true, error: null });
//     try {
//       // Fetch categories from API
//       const response = await fetch('/api/categories');
//       const data = await response.json();
//       set({ categories: data });
//     } catch (error) {
//       set({ error: (error as Error).message });
//     } finally {
//       set({ isLoading: false });
//     }
//   },
//   createCategory: async (data) => {
//     set({ isLoading: true, error: null });
//     try {
//       // Create category via API
//       const response = await fetch('/api/categories', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(data),
//       });
//       const newCategory = await response.json();
//       set((state) => ({ categories: [...state.categories, newCategory] }));
//     } catch (error) {
//       set({ error: (error as Error).message });
//     } finally {
//       set({ isLoading: false });
//     }
//   },
//   updateCategory: async (id, data) => {
//     set({ isLoading: true, error: null });
//     try {
//       // Update category via API
//       const response = await fetch(`/api/categories/${id}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(data),
//       });
//       const updatedCategory = await response.json();
//       set((state) => ({
//         categories: state.categories.map((cat) =>
//           cat.id === id ? updatedCategory : cat
//         ),
//       }));
//     } catch (error) {
//       set({ error: (error as Error).message });
//     } finally {
//       set({ isLoading: false });
//     }
//   },
//   deleteCategory: async (id) => {
//     set({ isLoading: true, error: null });
//     try {
//       // Delete category via API
//       await fetch(`/api/categories/${id}`, { method: 'DELETE' });
//       set((state) => ({
//         categories: state.categories.filter((cat) => cat.id !== id),
//       }));
//     } catch (error) {
//       set({ error: (error as Error).message });
//     } finally {
//       set({ isLoading: false });
//     }
//   },
// }));

