import { Link, useNavigate } from 'react-router-dom'
import { Avatar, Button, Dropdown, Layout, Typography } from 'antd'
import type { MenuProps } from 'antd'
import {
  GlobalOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { getUser, logOut } from '@/features/auth/services/auth'
import userAvatar from '@/assets/images/user.png'
import { useLanguage } from '@/context/LanguageContext'

const { Header } = Layout
const { Text } = Typography

type AdminHeaderProps = {
  collapsed: boolean
  onToggle: () => void
}

export function AdminHeader({ collapsed, onToggle }: AdminHeaderProps) {
  const navigate = useNavigate()
  const user = getUser()
  const { language, setLanguage , t} = useLanguage();


  function handleLogout() {
    logOut()
    navigate('/login', { replace: true })
  }

  const userMenuItems: MenuProps['items'] = [
    ...(user?.name
      ? [
          {
            key: 'user-name',
            label: user.name,
            disabled: true,
          },
        ]
      : []),
    {
      key: 'language',
      icon: <GlobalOutlined />,
      label: language === 'en' ? t.topbar.langEn : t.topbar.langAr,
      onClick: () => {
        setLanguage(language === 'en' ? 'ar' : 'en')
      },
      },
    {
      key: 'store',
      icon: <UserOutlined />,
      label: <Link to="/">{t.admin.viewStore}</Link>,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t.header.logout,
      onClick: handleLogout,
    },
   
    
  ]

  return (
    <Header className="!bg-white !px-4 flex items-center justify-between border-b border-neutral-200 !h-16 sticky top-0 z-10">
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={onToggle}
        aria-label={t.admin.toggleSidebar}
      />

      <div className="flex items-center gap-3">
        <Text type="secondary" className="!mb-0 hidden sm:inline">
          {t.admin.welcome}
          {user?.name ? `, ${user.name}` : ''}
        </Text>

        <Dropdown
          menu={{ items: userMenuItems }}
          placement="bottomRight"
          trigger={['click']}
        >
          <Avatar
            src={userAvatar}
            alt={user?.name || t.header.profile}
            className="cursor-pointer border border-neutral-200"
            size={36}
          />
        </Dropdown>
      </div>
    </Header>
  )
}
