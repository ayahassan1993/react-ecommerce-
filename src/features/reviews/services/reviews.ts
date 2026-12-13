import type { Review, ReviewSubmit } from '@/features/reviews/types/review.types'
import { supabaseAuthApi } from '@/lib/supabase'

/**
 * Same as supabase-js:
 *   .select(`*, user:profiles ( id, name, email )`)
 *
 * auth.users cannot be embedded — needs public.profiles + FK.
 */
const PRODUCT_REVIEW_SELECT = '*,user:profiles(*)'
const ALL_REVIEW_SELECT =
  '*,user:profiles(id,name,email),product:products(*)'

export async function getReviews(signal?: AbortSignal): Promise<Review[]> {
  const response = await supabaseAuthApi.get<Review[]>('/rest/v1/reviews', {
    signal,
    params: { select: ALL_REVIEW_SELECT },
  })
  return response.data ?? []
}

export async function getProductReviews(
  signal?: AbortSignal,
  productId?: string | number,
): Promise<Review[]> {
  const params: Record<string, string | number> = {
    select: PRODUCT_REVIEW_SELECT,
  }

  if (productId != null && productId !== '') {
    params.productId = `eq.${productId}`
  }

  const response = await supabaseAuthApi.get<Review[]>('/rest/v1/reviews', {
    signal,
    params,
  })
  return response.data ?? []
}

export async function addReview(review: ReviewSubmit, signal?: AbortSignal) {
  const response = await supabaseAuthApi.post<Review[]>(
    '/rest/v1/reviews',
    review,
    {
      signal,
      headers: { Prefer: 'return=representation' },
    },
  )
  return Array.isArray(response.data) ? response.data[0] : response.data
}

export async function updateReview(review: ReviewSubmit, signal?: AbortSignal) {
  if (review.id == null) {
    throw new Error('Review id is required')
  }

  const response = await supabaseAuthApi.patch<Review[]>(
    '/rest/v1/reviews',
    review,
    {
      signal,
      params: { id: `eq.${review.id}` },
      headers: { Prefer: 'return=representation' },
    },
  )
  return Array.isArray(response.data) ? response.data[0] : response.data
}

export async function deleteReview(id: number, signal?: AbortSignal) {
  await supabaseAuthApi.delete('/rest/v1/reviews', {
    signal,
    params: { id: `eq.${id}` },
    headers: { Prefer: 'return=minimal' },
  })
}
