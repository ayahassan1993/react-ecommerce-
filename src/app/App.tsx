import { ConfigProvider } from 'antd'
import { AppRoutes } from '@/app/router'
import { useLanguage } from '@/context/LanguageContext'

export function App() {
  const { dir } = useLanguage()

  return (
    <ConfigProvider direction={dir}>
      <AppRoutes />
    </ConfigProvider>
  )
}
