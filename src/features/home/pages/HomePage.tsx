import { HeroSection } from '@/features/home/components/hero-section/hero-section'
import { BestSellersList } from '@/features/products/components/BestSellersList'
import { CategoriesList } from '@/features/categories/components/CategoriesList'
import { ReviewsList } from '@/features/reviews/components/ReviewsList'
import { FeaturesSection } from '@/features/home/components/features/FeaturesSection'

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <CategoriesList />
      <BestSellersList />
      <ReviewsList />
      <FeaturesSection />
    </div>
  )
}
