import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Rate, message } from 'antd'
import { ArrowLeftOutlined, StarFilled } from '@ant-design/icons'
import { useLanguage } from '@/context/LanguageContext'
import type { Product } from '@/features/products/types/product.types'
import { getLocalizedText } from '@/lib/localized'
import { ProductCard } from '@/features/products/components/ProductCard'
import { Reviews } from '@/features/reviews/components/Reviews'
import { getProductById, getRelatedProducts } from '@/features/products/services/products'

export function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, language } = useLanguage()
  const [product, setProduct] = useState<(Product & { category_id?: string | number }) | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  useEffect(() => {
    if (!id) {
      message.error(t.productDetails.notFound)
      navigate('/', { replace: true })
      return
    }

    const controller = new AbortController()

    async function load() {
      try {
        const data = await getProductById(id!, controller.signal)
        if (controller.signal.aborted) return
        if (!data) {
          message.error(t.productDetails.notFound)
          navigate('/', { replace: true })
          return
        }
        setProduct(data)

        const categoryId = data.category_id ?? data.category?.id
        if (!categoryId) {
          setRelatedProducts([])
          return
        }

        const related = await getRelatedProducts(
          categoryId,
          data.id,
          controller.signal,
        )
        if (controller.signal.aborted) return
        setRelatedProducts(related)
      } catch {
        if (controller.signal.aborted) return
        setRelatedProducts([])
      }
    }

    void load()
    return () => controller.abort()
  }, [id, navigate, t.productDetails.notFound, t.productDetails.loadError])

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-14">
      <Link
        to="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-brand"
      >
        <ArrowLeftOutlined />
        {t.productDetails.backToProducts}
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden bg-neutral-100">
          <img
            src={product?.image}
            alt={getLocalizedText(product?.name, language)}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          {getLocalizedText(product?.category?.name, language) && (
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              {getLocalizedText(product?.category?.name, language)}
            </p>
          )}
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            {getLocalizedText(product?.name, language)}
          </h1>

          {product?.rating != null && Number(product?.rating) > 0 && (
            <div className="mt-4 flex items-center gap-2">
              <Rate
                disabled
                allowHalf
                value={Number(product?.rating)}
                character={<StarFilled />}
                className="!text-amber-400 text-sm"
              />
              <span className="text-sm text-neutral-600">
                {Number(product.rating).toFixed(1)}
              </span>
            </div>
          )}

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-semibold">
              ${Number(product?.price).toFixed(2)}
            </span>
            {product?.oldPrice != null && (
              <span className="text-base text-red-800 line-through">
                ${Number(product?.oldPrice).toFixed(2)}
              </span>
            )}
          </div>

          {getLocalizedText(product?.description, language) && (
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-neutral-600 md:text-base">
              {getLocalizedText(product?.description, language)}
            </p>
          )}

          <p className="mt-4 text-sm text-neutral-500">
            {t.productDetails.stock}:{' '}
            <span className="font-medium text-neutral-800">{product?.stock}</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              type="primary"
              size="large"
              className="!bg-brand hover:!bg-brand/90 min-w-40"
            >
              {t.productDetails.addToCart}
            </Button>
            <Button size="large">{t.productDetails.addToWishlist}</Button>
          </div>
        </div>
      </div>

      {id && <Reviews productId={+id} reloadProduct={(ratingValue: number, ratingCount: number) => setProduct({
        ...product ?? {},
        rating: ratingValue ?? 0,
        ratingCount: ratingCount ?? 0,
      } as Product)} />}

      <section className="mt-16 border-t border-neutral-200 pt-12 md:mt-20">
        <h2 className="text-2xl font-bold tracking-tight">
          {t.productDetails.relatedTitle}
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          {t.productDetails.relatedSubtitle}
        </p>
        {relatedProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm text-neutral-500">
            {t.productDetails.relatedEmpty}
          </p>
        )}
      </section>
    </div>
  )
}
