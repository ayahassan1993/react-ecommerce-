import { useEffect, useState } from 'react'
import { getReviews } from '@/features/reviews/services/reviews'
import { useLanguage } from '@/context/LanguageContext'
import { HomeReviewCard } from '@/features/reviews/components/HomeReviewCard'
import type { Review } from '@/features/reviews/types/review.types'

export function ReviewsList() {
  const { t } = useLanguage()
  const [reviews, setReviews] = useState<Review[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadReviews() {
      try {
        setError(null)
        const data = await getReviews(controller.signal)
        if (controller.signal.aborted) return
        setReviews(data)
      } catch {
        if (controller.signal.aborted) return
        setError(t.home.reviewsError)
      }
    }

    void loadReviews()
    return () => controller.abort()
  }, [t.home.reviewsError])

  return (
    <section className="w-full bg-[#f3efe6] py-12">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            {t.home.reviewsTitle}
          </h2>
          <p className="mt-2 text-sm text-neutral-600 md:text-base">
            {t.home.reviewsSubtitle}
          </p>
        </div>

        {error && (
          <p className="text-center text-sm text-accent">{error}</p>
        )}

        {!error && reviews.length === 0 && (
          <p className="text-center text-sm text-neutral-500">
            {t.home.reviewsEmpty}
          </p>
        )}

        {!error && reviews.length > 0 && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {reviews.map((review) => (
              <HomeReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
