import type { CreateProductPayload, Product } from '@/features/products/types/product.types'
import { supabaseAuthApi } from '@/lib/supabase'

/** Embed full category object via FK category_id → categories */
const PRODUCT_SELECT = '*, category:categories(*)'

export type ProductListFilters = {
  minPrice?: number
  maxPrice?: number
  categoryId?: string | null
  bestSellerOnly?: boolean
  minRating?: number
  page?: number
  pageSize?: number
}

export type ProductListResult = {
  products: Product[]
  total: number
  page: number
  pageSize: number
}

function parseContentRangeTotal(contentRange?: string): number {
  if (!contentRange) return 0
  const match = contentRange.match(/\/(\d+|\*)/)
  if (!match || match[1] === '*') return 0
  return Number(match[1])
}

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await supabaseAuthApi.get<Product[]>('/rest/v1/products', {
    params: { select: PRODUCT_SELECT },
    signal,
  })
  return response.data
}

/** Filtered + paginated products from Supabase/PostgREST */
export async function getFilteredProducts(
  filters: ProductListFilters = {},
  signal?: AbortSignal,
): Promise<ProductListResult> {
  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 12
  const offset = (page - 1) * pageSize

  const params: Record<string, string | number> = {
    select: PRODUCT_SELECT,
    limit: pageSize,
    offset,
    order: 'created_at.desc',
  }

  const priceFilters: string[] = []
  if (filters.minPrice != null) priceFilters.push(`price.gte.${filters.minPrice}`)
  if (filters.maxPrice != null) priceFilters.push(`price.lte.${filters.maxPrice}`)
  if (priceFilters.length > 0) {
    params.and = `(${priceFilters.join(',')})`
  }

  if (filters.categoryId) {
    params.categoryId = `eq.${filters.categoryId}`
  }
  if (filters.bestSellerOnly) {
    params.bestSeller = 'eq.true'
  }
  if (filters.minRating != null && filters.minRating > 0) {
    params.rating = `gte.${filters.minRating}`
  }

  const response = await supabaseAuthApi.get<Product[]>('/rest/v1/products', {
    signal,
    params,
    headers: { Prefer: 'count=exact' },
  })

  return {
    products: response.data ?? [],
    total: parseContentRangeTotal(response.headers['content-range']),
    page,
    pageSize,
  }
}

/** Min/max price for the filter slider */
export async function getProductPriceBounds(
  signal?: AbortSignal,
): Promise<[number, number]> {
  const [minRes, maxRes] = await Promise.all([
    supabaseAuthApi.get<Pick<Product, 'price'>[]>('/rest/v1/products', {
      params: { select: 'price', order: 'price.asc', limit: 1 },
      signal,
    }),
    supabaseAuthApi.get<Pick<Product, 'price'>[]>('/rest/v1/products', {
      params: { select: 'price', order: 'price.desc', limit: 1 },
      signal,
    }),
  ])

  const min = Math.floor(Number(minRes.data?.[0]?.price ?? 0))
  const max = Math.ceil(Number(maxRes.data?.[0]?.price ?? 100))
  return [min, max === min ? min + 1 : max]
}

export async function getBestSellers(signal?: AbortSignal): Promise<Product[]> {
  const response = await supabaseAuthApi.get<Product[]>('/rest/v1/products', {
    params: {
      select: PRODUCT_SELECT,
      bestSeller: 'eq.true',
    },
    signal,
  })
  return response.data
}

export async function createProduct(product: CreateProductPayload): Promise<Product> {
  const response = await supabaseAuthApi.post<Product>('/rest/v1/products', product)
  return response.data
}

export async function deleteProduct(id: string): Promise<void> {
  // PostgREST: /products?id=eq.2  — not /products/2
  await supabaseAuthApi.delete('/rest/v1/products', {
    params: { id: `eq.${id}` },
    headers: { Prefer: 'return=minimal' },
  })
}

export async function updateProduct(
  id: string,
  product: CreateProductPayload,
): Promise<Product> {
  const response = await supabaseAuthApi.patch<Product[]>(
    '/rest/v1/products',
    product,
    {
      params: { id: `eq.${id}` },
      headers: { Prefer: 'return=representation' },
    },
  )
  return Array.isArray(response.data) ? response.data[0] : response.data
}

export async function getProductById(
  id: string,
  signal?: AbortSignal,
): Promise<Product & { category_id?: string | number }> {
  const response = await supabaseAuthApi.get<
    (Product & { category_id?: string | number })[]
  >('/rest/v1/products', {
    params: {
      id: `eq.${id}`,
      select: PRODUCT_SELECT,
    },
    signal,
  })
  return response.data[0]
}

/** Products in the same category, excluding the current product */
export async function getRelatedProducts(
  categoryId: string | number,
  excludeProductId: string | number,
  signal?: AbortSignal,
  limit = 4,
): Promise<Product[]> {
  const response = await supabaseAuthApi.get<Product[]>('/rest/v1/products', {
    params: {
      select: PRODUCT_SELECT,
      categoryId: `eq.${categoryId}`,
      id: `neq.${excludeProductId}`,
      limit,
    },
    signal,
  })
  return response.data ?? []
}

export async function updateProductReviews(productId: number, reviews: number,reviewsCount: number): Promise<number> {
  const response = await supabaseAuthApi.patch<number>('/rest/v1/products', {
    
    rating: reviews ,
    ratingCount: reviewsCount,
    },
    {
      params: { id: `eq.${productId}` },
      headers: { Prefer: 'return=representation' },
    },
  )
  return response.data;
}
