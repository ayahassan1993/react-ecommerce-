import axios from 'axios'

/** json-server (products, categories, reviews, ...) */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})
