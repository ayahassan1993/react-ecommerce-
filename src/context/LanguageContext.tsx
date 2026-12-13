import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  defaultLanguage,
  languages,
  type LanguageCode,
  type LanguageConfig,
  type Messages,
  type TextDirection,
} from '../assets/i18n'

type LanguageContextValue = {
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
  t: Messages
  dir: TextDirection
  languages: LanguageConfig[]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

type LanguageProviderProps = {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<LanguageCode>(defaultLanguage)

  const current = languages[language]

  useEffect(() => {
    document.documentElement.lang = current.code
    document.documentElement.dir = current.dir
  }, [current])

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: current.messages,
    dir: current.dir,
    languages: Object.values(languages),
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}
