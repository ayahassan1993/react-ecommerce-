import axios from 'axios'
import { attachLoadingInterceptor } from '@/lib/httpLoading'

/** json-server (products, categories, reviews, ...) */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

attachLoadingInterceptor(api)
