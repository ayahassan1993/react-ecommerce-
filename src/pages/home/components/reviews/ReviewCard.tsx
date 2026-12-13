import { Link } from 'react-router-dom'
import { Check, Star } from 'lucide-react'
import type { HomeReview } from '@/models/review.model'
import { useLanguage } from '@/context/LanguageContext'
import { getLocalizedText } from '@/utils/localized'

type ReviewCardProps = {
  review: HomeReview
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { language, t } = useLanguage()
  const productName = getLocalizedText(review.product.name, language)
  const comment = getLocalizedText(review.comment, language)

  return (
    <article className="flex overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="w-2/5 shrink-0 self-stretch">
        <img
          src={review.image}
          alt={review.author}
          className="h-full min-h-64 w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5 md:p-6">
        <div className="space-y-3">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5`}>
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className={`size-4 ${
                  index < review.rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-neutral-200 text-neutral-200'
                }`}
              />
            ))}
          </div>

          <p className="text-sm">
            <span className="font-semibold">{review.author}.</span>
            {review.verified && (
              <span className="ms-2 inline-flex items-center gap-1 text-xs italic text-neutral-500">
                <Check className="size-3.5 text-neutral-400" strokeWidth={2.5} aria-hidden />
                {t.home.verifiedBuyer}
              </span>
            )}
          </p>

          <p className="text-sm leading-relaxed text-neutral-700">{comment}</p>
        </div>

        <div className="border-t border-neutral-200 pt-4">
          <Link
            to={`/products/${review.product.id}`}
            className="flex items-center gap-3"
          >
            <img
              src={review.product.image}
              alt={productName}
              className="size-12 shrink-0 rounded object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{productName}</p>
              <p className="mt-0.5 flex items-center gap-2 text-sm">
                <span
                  className={
                    review.product.compareAtPrice
                      ? 'font-semibold text-accent'
                      : 'font-semibold'
                  }
                >
                  ${review.product.price.toFixed(2)}
                </span>
                {review.product.compareAtPrice != null && (
                  <span className="text-neutral-400 line-through">
                    ${review.product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </article>
  )
}
