import type { Product } from '../types/product'
import { ProductCard } from './ProductCard'
import '../styles/ProductCard.css'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="no-results">
        <p>No products found matching your filters.</p>
      </div>
    )
  }

  return (
    <div className="product-cards-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
