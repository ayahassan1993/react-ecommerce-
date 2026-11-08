import type { TopSlider } from "@/models/top-slider.model"
import { api } from "./api"

export async function getHeroSlides(){
    const response = await api.get<TopSlider[]>('/topSlider')
    console.log(response.data)
    return response.data
}