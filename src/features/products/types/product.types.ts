import type { UploadFile } from 'antd'
import type { Category } from '@/features/categories/types/category.types'
import type { LocalizedText } from '@/types/common'

export type { Category, LocalizedText }
export type { CreateCategoryPayload } from '@/features/categories/types/category.types'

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
