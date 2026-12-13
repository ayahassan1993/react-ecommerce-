import { Link } from 'react-router-dom'
import type { Product } from '@/features/products/types/product.types'
import { useLanguage } from '@/context/LanguageContext'
import { getLocalizedText } from '@/lib/localized'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useLanguage()
  const name = getLocalizedText(product.name, language)

  return (
    <article className="group flex flex-col">
      <Link to={`/products/${product.id}`} className="overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={name}
          className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="mt-3 space-y-1">
        <p className="text-xs uppercase tracking-wide text-neutral-500">
          {getLocalizedText(product.category.name, language)}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="block text-sm font-medium text-brand hover:underline"
        >
          {name}
        </Link>
        <p className="text-sm font-semibold inline-flex items-center gap-2">
          <span>${product.price.toFixed(2)}</span>
          {product.oldPrice != null && (
            <span className="text-red-800 line-through font-normal text-xs">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </p>
      </div>
    </article>
  )
}
