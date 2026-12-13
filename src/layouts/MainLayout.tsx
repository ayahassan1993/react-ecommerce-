import { Outlet } from 'react-router-dom'
import { Footer } from '@/layouts/Footer'
import { Header } from '@/layouts/Header'
import { TopBar } from '@/layouts/TopBar'

export function MainLayout() {
  return (
    <div>
      <TopBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
