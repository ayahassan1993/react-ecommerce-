import type { LocalizedText } from "./product.model"

export interface TopSlider {
  id: string
  image: string
  title?: LocalizedText
  description?: LocalizedText
}