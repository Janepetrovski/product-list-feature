import { useMemo } from 'react'
import type { Product, SortOrder } from '../types/product'

interface UseProductFilteringParams {
  products: Product[]
  nameFilter: string
  categoryFilter: string
  inStockOnly: boolean
  sortPrice: SortOrder
}

export function useProductFiltering({
  products,
  nameFilter,
  categoryFilter,
  inStockOnly,
  sortPrice,
}: UseProductFilteringParams) {
  return useMemo(() => {
    let result = products


    if (nameFilter) {
      result = result.filter(p => p.name.includes(nameFilter))
    }

  
    if (categoryFilter !== 'all') {
      result = result.filter(p => p.category === categoryFilter)
    }

  
    if (inStockOnly) {
      result = result.filter(p => p.inStock)
    }

  
    if (sortPrice !== 'none') {
      result = [...result].sort((a, b) => {
        return sortPrice === 'asc' ? a.price - b.price : b.price - a.price
      })
    }

    return result
  }, [products, nameFilter, categoryFilter, inStockOnly, sortPrice])
}
