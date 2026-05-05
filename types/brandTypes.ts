export interface Brand {
  id: number
  name: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CreateBrandInput {
  name: string
  description?: string
}

export type UpdateBrandInput = Partial<CreateBrandInput>
export interface BrandState {
  brands: Brand[]
  isFetching: boolean
  isCreating: boolean
  isUpdating: boolean
  isDeleting: boolean
  error: string | null
  fetchBrands: () => Promise<void>
  createBrand: (data: CreateBrandInput) => Promise<Brand>
  updateBrand: (id: number, data: UpdateBrandInput) => Promise<Brand>
  deleteBrand: (id: number) => Promise<void>
}
