import type { LocalizedText } from '@/types/common'

export interface Category {
  id: string
  name: LocalizedText
  description: LocalizedText
  image: string
}

export interface CreateCategoryPayload {
  name: LocalizedText
  description: LocalizedText
  image: string
}
