import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import type { MenuProps } from 'antd'
import {
  AppstoreOutlined,
  CommentOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  TagsOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { useLanguage } from '@/context/LanguageContext'

const { Sider } = Layout

type AdminSidebarProps = {
  collapsed: boolean
}

export function AdminSidebar({ collapsed }: AdminSidebarProps) {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  const items: MenuProps['items'] = useMemo(
    () => [
      {
        key: '/admin',
        icon: <DashboardOutlined />,
        label: t.admin.dashboard,
      },
      {
        key: '/admin/products',
        icon: <ShoppingOutlined />,
        label: t.admin.products,
      },
      {
        key: '/admin/categories',
        icon: <TagsOutlined />,
        label: t.admin.categories,
      },
      {
        key: '/admin/orders',
        icon: <AppstoreOutlined />,
        label: t.admin.orders,
      },
      {
        key: '/admin/reviews',
        icon: <CommentOutlined />,
        label: t.admin.reviews,
      },
      {
        key: '/admin/users',
        icon: <TeamOutlined />,
        label: t.admin.users,
      },
    ],
    [t.admin],
  )

  const selectedKey =
    items
      ?.map((item) => item?.key)
      .filter(Boolean)
      .find((key) =>
        key === '/admin'
          ? location.pathname === '/admin'
          : location.pathname.startsWith(String(key)),
      ) ?? '/admin'

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={240}
      className="!bg-white border-e border-neutral-200 min-h-screen"
    >
      <div className="flex h-16 items-center justify-center border-b border-neutral-200 px-4">
        <span className="truncate text-base font-bold tracking-tight">
          {collapsed ? 'E' : t.admin.panelTitle}
        </span>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[String(selectedKey)]}
        items={items}
        onClick={({ key }) => navigate(key)}
        className="!border-none"
      />
    </Sider>
  )
}
