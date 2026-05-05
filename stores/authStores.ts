import { AuthServices } from "@/services/AuthServices"
import { AuthState } from "@/types/authTypes"
import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useAuthStores = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (data) => {
        set({ isLoading: true, error: null })
        try {
          const response = await AuthServices.login(data)
          set({ user: response.user, token: response.access_token })
        } catch (error) {
          set({ error: (error as Error).message })
        } finally {
          set({ isLoading: false })
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null })
        try {
          const response = await AuthServices.register({ ...data, role: "USER" })
          set({ user: response.user, token: response.access_token })
        } catch (error) {
          set({ error: (error as Error).message })
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null })
      },

      updateUser: async (data) => {
        const { user, token } = get()
        if (!user || !token) throw new Error("No user logged in")

        set({ isLoading: true, error: null })

        try {
          const result = await AuthServices.updateUser(user.id, token, data)
          set({ user: result })
        } catch (error) {
          set({ error: (error as Error).message })
        } finally {
          set({ isLoading: false })
        }
      },

      clearError: () => set({ error: null }),

      setUser: (user) => set({ user }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
)
