import type { TopSlider } from '@/features/home/types/top-slider.types'
import { api } from '@/lib/api'

export async function getHeroSlides(signal?: AbortSignal): Promise<TopSlider[]> {
  const response = await api.get<TopSlider[]>('/topSlider', { signal })
  return response.data
}