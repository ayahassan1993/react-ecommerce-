import { useEffect, useState } from 'react'
import { Carousel } from 'antd'
import type { Product } from '@/models/product.model'
import { getBestSellers } from '@/services/products'
import { useLanguage } from '@/context/LanguageContext'
import { ProductCard } from './ProductCard'

function chunkProducts(products: Product[], size: number) {
  const chunks: Product[][] = []
  for (let i = 0; i < products.length; i += size) {
    chunks.push(products.slice(i, i + size))
  }
  return chunks
}

export function BestSellersList() {
  const { t } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadBestSellers() {
      try {
        setLoading(true)
        setError(null)
        const data = await getBestSellers(controller.signal)
        setProducts(data)
      } catch {
        if (controller.signal.aborted) return
        setError(t.home.bestSellersError)
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadBestSellers()

    return () => controller.abort()
  }, [t.home.bestSellersError])

  const slides = chunkProducts(products, 4)

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          {t.home.bestSellersTitle}
        </h2>
        <p className="mt-2 text-sm text-neutral-600 md:text-base">
          {t.home.bestSellersSubtitle}
        </p>
      </div>

      {loading && (
        <p className="text-center text-sm text-neutral-500">{t.home.loading}</p>
      )}

      {error && <p className="text-center text-sm text-accent">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="text-center text-sm text-neutral-500">{t.home.empty}</p>
      )}

      {!loading && !error && products.length > 0 && (
        <Carousel arrows dots={false} className="best-sellers-carousel">
          {slides.map((group, index) => (
            <div key={index} className="px-2">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {group.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      )}
    </section>
  )
}
