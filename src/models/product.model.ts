import type { LanguageCode } from '@/i18n'

/** Text available in both app languages */
export type LocalizedText = Record<LanguageCode, string>

export interface Category {
  id: string
  name: string
  description: string
}

export interface Product {
  id: string
  name: LocalizedText
  price: number
  description: string
  image: string
  category: Category
  stock: number
  rating: number
  bestSeller: boolean
}
