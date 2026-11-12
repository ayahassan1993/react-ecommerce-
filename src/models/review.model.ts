import type { LocalizedText } from '@/models/product.model'

export interface ReviewProduct {
  id: string
  name: LocalizedText
  image: string
  price: number
  compareAtPrice?: number
}

export interface Review {
  id: string
  author: string
  verified: boolean
  rating: number
  comment: LocalizedText
  image: string
  product: ReviewProduct
}
