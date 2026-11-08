import { useEffect, useState } from 'react'
import type { Product } from '@/models/product.model'
import { getBestSellers } from '@/services/products'
import { useLanguage } from '@/context/LanguageContext'
import { ProductCard } from './ProductCard'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel'

export function BestSellersList() {
  const { t } = useLanguage()
  const { language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadBestSellers() {
      try {
        setLoading(true)
        setError(null)
        const data = await getBestSellers()
        if (isMounted) {
          setProducts(data)
        }
      } catch {
        if (isMounted) {
          setError(t.home.bestSellersError)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void loadBestSellers()

    return () => {
      isMounted = false
    }
  }, [t.home.bestSellersError])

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

      {error && (
        <p className="text-center text-sm text-accent">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-center text-sm text-neutral-500">{t.home.empty}</p>
      )}

      {!loading && !error && products.length > 0 && (
         <Carousel
         className="w-full "
         dir={language === 'ar' ? 'rtl' : 'ltr'}
         opts={{
             direction: language === 'ar' ? 'rtl' : 'ltr',
         }}
     >
         <CarouselContent>
             {products.map((product) => (
                 <CarouselItem key={product.id}  className="basis-1/2 pl-1 lg:basis-1/4">
                     <ProductCard product={product} />
                 </CarouselItem>
             ))}
         </CarouselContent>
         <CarouselPrevious className="left-5  w-16 h-16 bg-white/80 text-lg" />
         <CarouselNext className="right-5  w-16 h-16 bg-white/80 text-lg" />
     </Carousel>
        // <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          
        // </div>
      )}
    </section>
  )
}
