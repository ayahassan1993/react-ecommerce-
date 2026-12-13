import { Typography } from 'antd'
import { useLanguage } from '@/context/LanguageContext'

const { Title, Paragraph } = Typography

export function AdminDashboard() {
  const { t } = useLanguage()

  return (
    <div>
      <Title level={3} className="!mb-2">
        {t.admin.dashboard}
      </Title>
      <Paragraph type="secondary" className="!mb-0">
        {t.admin.dashboardSubtitle}
      </Paragraph>
    </div>
  )
}
