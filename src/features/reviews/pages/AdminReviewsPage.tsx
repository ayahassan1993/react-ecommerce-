import { Typography } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import { Reviews } from '@/features/reviews/components/Reviews'

const { Title, Paragraph } = Typography

export function AdminReviewsPage() {
  const { t } = useLanguage()

  return (
    <div>
      <Title level={3} className="!mb-1">
        {t.admin.reviews}
      </Title>
      <Paragraph type="secondary" className="!mb-6">
        {t.admin.reviewsSubtitle}
      </Paragraph>

      <Reviews showHeader={false} />
    </div>
  )
}
