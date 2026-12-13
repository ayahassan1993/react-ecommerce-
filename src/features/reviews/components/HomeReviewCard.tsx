import { Star } from 'lucide-react'
import type { Review } from '@/features/reviews/types/review.types'
import { useLanguage } from '@/context/LanguageContext'

type HomeReviewCardProps = {
  review: Review
}

export function HomeReviewCard({ review }: HomeReviewCardProps) {
  const { t } = useLanguage()
  const author = review.user?.name || review.user?.email || '—'

  return (
    <article className="flex flex-col justify-between gap-4 rounded-xl bg-white p-5 shadow-sm md:p-6">
      <div className="space-y-3">
        <div
          className="flex items-center gap-0.5"
          aria-label={`${review.rating} out of 5`}
        >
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
          <span className="font-semibold">{author}</span>
          <span className="ms-2 text-xs italic text-neutral-500">
            {t.home.verifiedBuyer}
          </span>
        </p>

        <p className="text-sm leading-relaxed text-neutral-700">
          {review.comment}
        </p>
      </div>
    </article>
  )
}
