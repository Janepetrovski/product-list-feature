import type { Product } from '../types/product'
import { StatusBadge } from './StatusBadge'
import '../styles/ProductRow.css'

interface ProductRowProps {
  product: Product
}

export function ProductRow({ product }: ProductRowProps) {
  return (
    <tr className={!product.inStock ? 'out-of-stock' : ''}>
      <td className="product-name">{product.name}</td>
      <td className="product-category">{product.category}</td>
      <td className="product-price">${product.price.toFixed(2)}</td>
      <td className="product-status">
        <StatusBadge inStock={product.inStock} />
      </td>
    </tr>
  )
}
