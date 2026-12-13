import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Layout } from 'antd'
import { AdminHeader } from '@/features/admin/components/AdminHeader'
import { AdminSidebar } from '@/features/admin/components/AdminSidebar'

const { Content } = Layout

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout className="min-h-screen !bg-neutral-50">
      <AdminSidebar collapsed={collapsed} />

      <Layout>
        <AdminHeader
          collapsed={collapsed}
          onToggle={() => setCollapsed((open) => !open)}
        />

        <Content className="m-4 md:m-6">
          <div className="min-h-[calc(100vh-8rem)] rounded-lg bg-white p-4 md:p-6">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
