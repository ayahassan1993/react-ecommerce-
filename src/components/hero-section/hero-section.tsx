import { useEffect, useState } from "react"
import { useLanguage } from "@/context/LanguageContext"
import type { TopSlider } from "@/models/top-slider.model"
import { getHeroSlides } from "@/services/top-slider"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { HeroSlide } from "./hero-slide"


export function HeroSection() {
    const { language } = useLanguage()
    const { t } = useLanguage();
    const [heroSlides, setHeroSlides] = useState<TopSlider[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        let isMounted = true;
        async function fetchHeroSlides() {
            try {
                setLoading(true);
                const slides = await getHeroSlides();
                if (isMounted) {
                    setHeroSlides(slides);
                }
            }
            catch (error) {
                if (isMounted) {
                    setLoading(false);
                    setError(t.home.heroSlidesError);
                }
            }
            finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }
        void fetchHeroSlides();
        return () => {
            isMounted = false;
        }
    }, [t.home.heroSlidesError]);
    
    if (loading) {
        return <p className="p-6 text-center text-sm text-neutral-500">{t.home.loading}</p>
    }

    if (error) {
        return <p className="p-6 text-center text-sm text-accent">{error}</p>
    }

    return (
        <Carousel
            className="w-full"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            opts={{
                direction: language === 'ar' ? 'rtl' : 'ltr',
            }}
        >
            <CarouselContent>
                {heroSlides.map((slide) => (
                    <CarouselItem key={slide.id}>
                        <HeroSlide slide={slide} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-5  w-16 h-16 bg-white/80 text-lg" />
            <CarouselNext className="right-5  w-16 h-16 bg-white/80 text-lg" />
        </Carousel>
    )
}