export interface Product {
    id: number,
    name: string,
    description: string,
    price: number,
    image: string,
    categoryId: number,
    createdAt: string,
    updatedAt: string
}

export interface CreateProductInput {
    name: string,
    description: string,
    price: number,
    image: string,
    categoryId: number
}

export type UpdateProductInput = Partial<CreateProductInput>
export interface ProductState {
    products: Product[],
    isFetching: boolean,
    isCreating: boolean,
    isUpdating: boolean,
    isDeleting: boolean,
    error: string | null,
    fetchProducts: () => Promise<void>,
    createProduct: (data: CreateProductInput) => Promise<Product>,
    updateProduct: (id: number, data: UpdateProductInput) => Promise<Product>,
    deleteProduct: (id: number) => Promise<void>
}