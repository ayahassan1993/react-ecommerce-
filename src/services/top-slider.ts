import type { TopSlider } from '@/models/top-slider.model'
import { api } from './api'

export async function getHeroSlides(signal?: AbortSignal): Promise<TopSlider[]> {
  const response = await api.get<TopSlider[]>('/topSlider', { signal })
  return response.data
}