import type { LanguageCode } from '@/assets/i18n'
import type { UploadFile } from 'antd'

/** Text available in both app languages */
export type LocalizedText = Record<LanguageCode, string>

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

export interface Product {
  id: number
  name: LocalizedText
  price: number
  oldPrice?: number
  description: LocalizedText
  image: string
  category: Category
  stock: number
  rating: number
  ratingCount: number
  bestSeller: boolean
}

export type ProductFormFields = {
  name: LocalizedText
  price: number
  oldPrice?: number
  description: LocalizedText
  categoryId: string
  stock: number
  bestSeller: boolean
  /** Ant Design Upload fileList */
  file?: UploadFile[]
}

export type CreateProductPayload = {
  name: LocalizedText
  price: number
  oldPrice?: number
  description: LocalizedText
  categoryId: string
  stock: number
  bestSeller: boolean
  image: string
}