export interface Product {
  id: number
  name: string
  category: string
  price: number
  inStock: boolean
}

export type SortOrder = 'none' | 'asc' | 'desc'
