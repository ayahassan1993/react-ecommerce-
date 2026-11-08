import type { Category } from "@/models/product.model";
import { api } from "./api";

export async function getCategories(): Promise<Category[]> { 
    const response = await api.get('/categories');
    return response?.data;
}