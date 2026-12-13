import { ar } from './ar'
import { en } from './en'

export type LanguageCode = 'en' | 'ar'
export type TextDirection = 'ltr' | 'rtl'

export type LanguageConfig = {
  code: LanguageCode
  label: string
  dir: TextDirection
  messages: typeof en
}

export const languages: Record<LanguageCode, LanguageConfig> = {
  en: {
    code: 'en',
    label: 'EN',
    dir: 'ltr',
    messages: en,
  },
  ar: {
    code: 'ar',
    label: 'AR',
    dir: 'rtl',
    messages: ar,
  },
}

export const defaultLanguage: LanguageCode = 'en'

export type { Messages } from './en'
