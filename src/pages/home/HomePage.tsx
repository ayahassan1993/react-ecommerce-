import { HeroSection } from '@/pages/home/components/hero-section/hero-section'
import { BestSellersList } from './components/product/BestSellersList'
import { CategoriesList } from './components/categories/categories-list'
import { ReviewsList } from './components/reviews/ReviewsList'
import { FeaturesSection } from './components/features/FeaturesSection'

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
