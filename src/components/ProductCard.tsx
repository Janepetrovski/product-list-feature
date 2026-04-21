import type { Product } from '../types/product'
import { StatusBadge } from './StatusBadge'
import '../styles/ProductCard.css'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
      <div className="product-card-header">
        <h3 className="product-card-name">{product.name}</h3>
        <StatusBadge inStock={product.inStock} />
      </div>
      <div className="product-card-body">
        <div className="product-card-field">
          <span className="label">Category</span>
          <span className="value">{product.category}</span>
        </div>
        <div className="product-card-field">
          <span className="label">Price</span>
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
