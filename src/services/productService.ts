import type { Product } from '../types/product'

const STORAGE_KEY = 'products_data'


const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: "Wireless Mouse", category: "Accessories", price: 19.99, inStock: true },
  { id: 2, name: "Mechanical Keyboard", category: "Accessories", price: 59.99, inStock: false },
  { id: 3, name: "4K Monitor", category: "Displays", price: 299.99, inStock: true },
  { id: 4, name: "USB C Hub", category: "Accessories", price: 29.99, inStock: true },
  { id: 5, name: "Laptop Stand", category: "Accessories", price: 39.99, inStock: false },
]


export function initializeStorage(): void {
  const existingData = localStorage.getItem(STORAGE_KEY)
  if (!existingData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS))
  }
}


export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve, reject) => {
  
    const timeoutId = setTimeout(() => {
      try {
        const data = localStorage.getItem(STORAGE_KEY)
        if (!data) {
          throw new Error('No products found in storage')
        }
        const products: Product[] = JSON.parse(data)
        resolve(products)
      } catch (error) {
        reject(new Error('Failed to fetch products'))
      }
    }, 500)

  
  })
}


export function addProduct(product: Omit<Product, 'id'>): Promise<Product> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      try {
        const data = localStorage.getItem(STORAGE_KEY)
        if (!data) {
          throw new Error('Storage not initialized')
        }
        const products: Product[] = JSON.parse(data)
        const newProduct: Product = {
          ...product,
          id: Math.max(...products.map(p => p.id), 0) + 1,
        }
        products.push(newProduct)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
        resolve(newProduct)
      } catch (error) {
        reject(new Error('Failed to add product'))
      }
    }, 300)
  })
}


export function updateProduct(id: number, updates: Partial<Product>): Promise<Product> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      try {
        const data = localStorage.getItem(STORAGE_KEY)
        if (!data) {
          throw new Error('Storage not initialized')
        }
        const products: Product[] = JSON.parse(data)
        const index = products.findIndex(p => p.id === id)
        if (index === -1) {
          throw new Error('Product not found')
        }
        const updatedProduct = { ...products[index], ...updates }
        products[index] = updatedProduct
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
        resolve(updatedProduct)
      } catch (error) {
        reject(new Error('Failed to update product'))
      }
    }, 300)
  })
}


export function deleteProduct(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      try {
        const data = localStorage.getItem(STORAGE_KEY)
        if (!data) {
          throw new Error('Storage not initialized')
        }
        const products: Product[] = JSON.parse(data)
        const filtered = products.filter(p => p.id !== id)
        if (filtered.length === products.length) {
          throw new Error('Product not found')
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
        resolve()
      } catch (error) {
        reject(new Error('Failed to delete product'))
      }
    }, 300)
  })
}


export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY)
}


export function resetStorage(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS))
}
