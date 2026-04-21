import '../styles/StatusBadge.css'

interface StatusBadgeProps {
  inStock: boolean
}

export function StatusBadge({ inStock }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
      {inStock ? 'In Stock' : 'Out of Stock'}
    </span>
  )
}
