import type { TopSlider } from '@/features/home/types/top-slider.types'
import { useLanguage } from '@/context/LanguageContext'
import { getLocalizedText } from '@/lib/localized'

type HeroSlideProps = {
  slide: TopSlider
}

export function HeroSlide({ slide }: HeroSlideProps) {
  const { language } = useLanguage()
  const title = slide.title
    ? getLocalizedText(slide.title, language)
      : undefined
    const description = slide.description
      ? getLocalizedText(slide.description, language)
      : undefined

  return (
    <div className="relative w-full overflow-hidden">
      <img
        src={slide.image}
        alt={title ?? 'Hero slide'}
        className="aspect-[16/7] w-full object-cover md:aspect-[21/8]"
      />
      {title && (
              <div className="absolute inset-0  flex h-full flex-col justify-end  items-start bg-gradient-to-t from-black/50 to-transparent px-24 py-12 lg:p-20">
                  
                  <h2 className="text-2xl font-bold text-white md:text-4xl">{title}</h2>
                  <p className="text-white md:text-lg">{description}</p>
        </div>
      )}
    </div>
  )
}
