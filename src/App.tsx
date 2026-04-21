import { useState, useMemo, useEffect } from 'react'
import type { SortOrder } from './types/product'
import { useProductFiltering } from './hooks/useProductFiltering'
import { useProducts } from './hooks/useProducts'
import { initializeStorage } from './services/productService'
import { FilterBar } from './components/FilterBar'
import { ProductTable } from './components/ProductTable'
import { ProductGrid } from './components/ProductGrid'
import { LoadingSpinner, ErrorMessage } from './components/LoadingError'
import './styles/globals.css'
import './App.css'

function App() {
  const [nameFilter, setNameFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortPrice, setSortPrice] = useState<SortOrder>('none')
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table')


  const { products, loading, error, refetch } = useProducts()


  useEffect(() => {
    initializeStorage()
  }, [])


  const categories = useMemo(() => {
    return ['all', ...new Set(products.map(p => p.category))]
  }, [products])


  const filteredProducts = useProductFiltering({
    products,
    nameFilter,
    categoryFilter,
    inStockOnly,
    sortPrice,
  })

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Product Explorer</h1>
        <p>Browse and filter our product catalog</p>
      </header>

      <main className="app-main">
    
        {loading && <LoadingSpinner />}

   
        {error && <ErrorMessage message={error} onRetry={refetch} />}

      
        {!loading && !error && (
          <>
        
            <FilterBar
              nameFilter={nameFilter}
              onNameFilterChange={setNameFilter}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              categories={categories}
              inStockOnly={inStockOnly}
              onInStockOnlyChange={setInStockOnly}
              sortPrice={sortPrice}
              onSortPriceChange={setSortPrice}
            />

        
            <div className="results-info">
              Found <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''} | 
              <button 
                className="view-toggle"
                onClick={() => setViewMode(viewMode === 'table' ? 'grid' : 'table')}
                aria-label={`Switch to ${viewMode === 'table' ? 'grid' : 'table'} view`}
              >
                {viewMode === 'table' ? '📋 Grid View' : '📊 Table View'}
              </button>
            </div>

           
            {viewMode === 'table' ? (
              <ProductTable products={filteredProducts} />
            ) : (
              <ProductGrid products={filteredProducts} />
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
