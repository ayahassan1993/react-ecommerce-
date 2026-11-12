import { ConfigProvider } from 'antd'
import { AppRoutes } from '../routes/AppRoutes'
import { useLanguage } from '../context/LanguageContext'

export function App() {
  const { dir } = useLanguage()

  return (
    <ConfigProvider direction={dir}>
      <AppRoutes />
    </ConfigProvider>
  )
}
