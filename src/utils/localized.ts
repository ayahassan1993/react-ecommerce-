import type { LanguageCode } from '@/i18n'
import type { LocalizedText } from '@/models/product.model'

export function getLocalizedText(
  value: LocalizedText,
  language: LanguageCode,
): string {
  return value[language] || value.en
}
