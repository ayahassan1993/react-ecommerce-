import type { Product } from '@/models/product.model'
import { api } from './api'

export async function getProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>('/products')
  return response.data
}

export async function getBestSellers(signal?: AbortSignal): Promise<Product[]> {
  const response = await api.get<Product[]>('/products', {
    params: { bestSeller: true },
    signal,
  })
  return response.data
}
