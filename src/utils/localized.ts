import type { LanguageCode } from '@/assets/i18n'
import type { LocalizedText } from '@/models/product.model'

/**
 * Shared localization helper (like an Angular pipe).
 * Accepts LocalizedText, plain string, or empty values.
 */
export function getLocalizedText(
  value: LocalizedText | string | null | undefined,
  language: LanguageCode,
): string {
  if (value == null || value === '') return ''
  if (typeof value === 'string') return value
  return value[language] || value.en || ''
}
