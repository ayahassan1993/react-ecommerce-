import { BadgeCheck, MessagesSquare, Package } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export function FeaturesSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Package,
      title: t.home.freeShippingTitle,
      description: t.home.freeShippingDescription,
    },
    {
      icon: BadgeCheck,
      title: t.home.freeReturnsTitle,
      description: t.home.freeReturnsDescription,
    },
    {
      icon: MessagesSquare,
      title: t.home.supportOnlineTitle,
      description: t.home.supportOnlineDescription,
    },
  ]

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon className="mb-4 size-8 stroke-[1.25]" aria-hidden />
            <h3 className="text-base font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
