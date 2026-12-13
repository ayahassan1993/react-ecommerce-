import type {
  Category,
  CreateCategoryPayload,
} from '@/features/categories/types/category.types'
import { supabaseAuthApi } from '@/lib/supabase'

const CATEGORIES_BUCKET = 'categories'

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  const response = await supabaseAuthApi.get<Category[]>('rest/v1/categories', {
    signal,
  })
  return response.data ?? []
}

/** Upload image to Supabase Storage, return public URL */
export async function uploadImage(file: File): Promise<string> {

  const ext = file.name.split('.').pop() || 'jpg'
  const path = `${file.name+'-'+Date.now()+'.'+ext}`

  const res = await supabaseAuthApi.post(
    `/storage/v1/object/${CATEGORIES_BUCKET}/${path}`,
    file,
  )

  if (res.status !== 200) {
    throw new Error(`Upload failed (${res.status})`)
  }

  return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/${CATEGORIES_BUCKET}/${path}`
}

export async function createCategory(
  category: CreateCategoryPayload,
): Promise<Category> {
    const response = await supabaseAuthApi.post<Category>('/rest/v1/categories', category);
    return response.data;
}

export async function deleteCategory(id: string): Promise<void> {
  await supabaseAuthApi.delete(`/rest/v1/categories`, {
    params: { id: `eq.${id}` },
    headers: {
      Prefer: 'return=minimal',
    },
  })
}

export async function updateCategory(id: string, category: Category): Promise<Category> {
  const response = await supabaseAuthApi.put<Category>(`/rest/v1/categories/${id}`, category);
  return response.data;
}

export async function getCategoryById(id: string): Promise<Category> {
  const response = await supabaseAuthApi.get<Category>(`/rest/v1/categories/${id}`);
  return response.data;
}