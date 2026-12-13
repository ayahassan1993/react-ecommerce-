import { HeroSection } from '@/features/home/components/HeroSection/HeroSection'
import { BestSellersList } from '@/features/products/components/BestSellersList'
import { CategoriesList } from '@/features/categories/components/CategoriesList'
import { ReviewsList } from '@/features/reviews/components/ReviewsList'
import { FeaturesSection } from '@/features/home/components/FeaturesSection'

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
