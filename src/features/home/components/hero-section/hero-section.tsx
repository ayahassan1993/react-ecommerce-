import { useEffect, useState } from 'react'
import { Carousel } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import type { TopSlider } from '@/features/home/types/top-slider.types'
import { getHeroSlides } from '@/features/home/services/top-slider'
import { HeroSlide } from '@/features/home/components/hero-section/hero-slide'

export function HeroSection() {
  const { t } = useLanguage()
  const [heroSlides, setHeroSlides] = useState<TopSlider[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchHeroSlides() {
      try {
        const slides = await getHeroSlides(controller.signal)
        if (controller.signal.aborted) return
        setHeroSlides(slides)
      } catch {
        if (controller.signal.aborted) return
        setError(t.home.heroSlidesError)
      }
    }

    void fetchHeroSlides()
    return () => controller.abort()
  }, [t.home.heroSlidesError])

  if (error) {
    return <p className="p-6 text-center text-sm text-accent">{error}</p>
  }

  if (heroSlides.length === 0) {
    return null
  }

  return (
    <Carousel arrows autoplay draggable className="w-full">
      {heroSlides.map((slide) => (
        <div key={slide.id}>
          <HeroSlide slide={slide} />
        </div>
      ))}
    </Carousel>
  )
}
