import { useEffect, useState } from 'react'
import { Pagination } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import type { Category } from '@/features/categories/types/category.types'
import type { Product } from '@/features/products/types/product.types'
import { ProductCard } from '@/features/products/components/ProductCard'
import { getCategories } from '@/features/categories/services/categories'
import {
  getFilteredProducts,
  getProductPriceBounds,
} from '@/features/products/services/products'
import {
  ProductsFilters,
  type ProductsFilterValues,
} from '@/features/products/components/ProductsFilters'

const PAGE_SIZE = 3

export function ProductsPage() {
  const { t } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [priceBounds, setPriceBounds] = useState<[number, number]>([0, 100])
  const [filters, setFilters] = useState<ProductsFilterValues>({
    priceRange: [0, 100],
    categoryId: null,
    bestSellerOnly: false,
    minRating: 0,
  })
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [boundsReady, setBoundsReady] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMeta() {
      try {
        const [categoriesData, bounds] = await Promise.all([
          getCategories(controller.signal),
          getProductPriceBounds(controller.signal),
        ])
        if (controller.signal.aborted) return

        setCategories(categoriesData ?? [])
        setPriceBounds(bounds)
        setFilters((prev) => ({ ...prev, priceRange: bounds }))
        setBoundsReady(true)
      } catch {
        if (controller.signal.aborted) return
        setBoundsReady(true)
      }
    }

    void loadMeta()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!boundsReady) return

    const controller = new AbortController()

    async function loadProducts() {
      try {
        setError(null)
        const result = await getFilteredProducts(
          {
            minPrice: filters.priceRange[0],
            maxPrice: filters.priceRange[1],
            categoryId: filters.categoryId,
            bestSellerOnly: filters.bestSellerOnly,
            minRating: filters.minRating,
            page,
            pageSize: PAGE_SIZE,
          },
          controller.signal,
        )
        if (controller.signal.aborted) return

        setProducts(result.products)
        setTotal(result.total)
      } catch {
        if (controller.signal.aborted) return
        setError(t.productsPage.loadError)
        setProducts([])
        setTotal(0)
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [filters, page, boundsReady, t.productsPage.loadError])

  function handleFiltersChange(next: ProductsFilterValues) {
    setFilters(next)
    setPage(1)
  }

  function clearFilters() {
    setFilters({
      priceRange: priceBounds,
      categoryId: null,
      bestSellerOnly: false,
      minRating: 0,
    })
    setPage(1)
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {t.productsPage.title}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 md:text-base">
          {t.productsPage.subtitle}
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
        <ProductsFilters
          categories={categories}
          priceBounds={priceBounds}
          values={filters}
          onChange={handleFiltersChange}
          onClear={clearFilters}
        />

        <div>
          <p className="mb-6 text-sm text-neutral-500">
            {total} {t.productsPage.results}
          </p>

          {error && <p className="text-sm text-accent">{error}</p>}

          {!error && products.length === 0 && (
            <p className="text-sm text-neutral-500">{t.productsPage.empty}</p>
          )}

          {!error && products.length > 0 && (
            <>
              <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {total > PAGE_SIZE && (
                <div className="mt-10 flex justify-center">
                  <Pagination
                    current={page}
                    pageSize={PAGE_SIZE}
                    total={total}
                    onChange={setPage}
                    showSizeChanger={false}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
