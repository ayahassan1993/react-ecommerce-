import { useEffect, useState } from 'react'
import { Carousel } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import type { TopSlider } from '@/models/top-slider.model'
import { getHeroSlides } from '@/services/top-slider'
import { HeroSlide } from './hero-slide'

export function HeroSection() {
  const { t } = useLanguage()
  const [heroSlides, setHeroSlides] = useState<TopSlider[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchHeroSlides() {
      try {
        setLoading(true)
        const slides = await getHeroSlides()
        setHeroSlides(slides)
      } catch {
        if (controller.signal.aborted) return
        setError(t.home.heroSlidesError)
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void fetchHeroSlides()

    return () => {
      controller.abort()
    }
  }, [t.home.heroSlidesError])

  if (loading) {
    return (
      <p className="p-6 text-center text-sm text-neutral-500">{t.home.loading}</p>
    )
  }

  if (error) {
    return <p className="p-6 text-center text-sm text-accent">{error}</p>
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
