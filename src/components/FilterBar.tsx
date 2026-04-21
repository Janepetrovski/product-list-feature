import type { SortOrder } from '../types/product'
import '../styles/FilterBar.css'

interface FilterBarProps {
  nameFilter: string
  onNameFilterChange: (value: string) => void
  categoryFilter: string
  onCategoryFilterChange: (value: string) => void
  categories: string[]
  inStockOnly: boolean
  onInStockOnlyChange: (value: boolean) => void
  sortPrice: SortOrder
  onSortPriceChange: (value: SortOrder) => void
}

export function FilterBar({
  nameFilter,
  onNameFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  categories,
  inStockOnly,
  onInStockOnlyChange,
  sortPrice,
  onSortPriceChange,
}: FilterBarProps) {
  return (
    <div className="filters-section">
      <div className="filter-group">
        <label htmlFor="name-filter">Search by Name</label>
        <input
          id="name-filter"
          type="text"
          placeholder="Enter product name..."
          value={nameFilter}
          onChange={(e) => onNameFilterChange(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          value={categoryFilter}
          onChange={(e) => onCategoryFilterChange(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="stock-toggle" className="checkbox-label">
          <input
            id="stock-toggle"
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockOnlyChange(e.target.checked)}
            className="filter-checkbox"
          />
          In Stock Only
        </label>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-price">Sort by Price</label>
        <select
          id="sort-price"
          value={sortPrice}
          onChange={(e) => onSortPriceChange(e.target.value as SortOrder)}
          className="filter-select"
        >
          <option value="none">No sorting</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>
    </div>
  )
}
