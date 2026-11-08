import { cn } from '@/lib/utils'
import { useLanguage } from '../../context/LanguageContext'

export function TopBar() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="min-h-10 bg-brand text-[13px] text-brand-foreground">
      <div className="mx-auto flex min-h-10 w-full max-w-7xl items-center justify-between gap-4 px-4">
        <p className="hidden whitespace-nowrap md:block">{t.topbar.welcome}</p>

        <p className="flex-1 text-center md:flex-none">
          <span>{t.topbar.promo}</span>{' '}
          <button type="button" className="btn-link">
            {t.topbar.signUp}
          </button>
        </p>

        <div
          className="flex shrink-0 items-center gap-1.5"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            className={cn('btn-lang', language === 'en' && 'is-active')}
            onClick={() => setLanguage('en')}
          >
            {t.topbar.langEn}
          </button>
          <span className="text-muted-foreground" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={cn('btn-lang', language === 'ar' && 'is-active')}
            onClick={() => setLanguage('ar')}
          >
            {t.topbar.langAr}
          </button>
        </div>
      </div>
    </div>
  )
}
