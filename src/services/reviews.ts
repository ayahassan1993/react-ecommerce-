import type { Review } from '@/models/review.model'
import { api } from './api'

export async function getReviews(signal?: AbortSignal): Promise<Review[]> {
  const response = await api.get<Review[]>('/reviews', { signal })
  return response.data
}
