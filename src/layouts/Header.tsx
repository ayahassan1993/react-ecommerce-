import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { DashboardOutlined, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { getRole, getToken, getUser, logOut } from "@/features/auth/services/auth";
import type { AuthUser } from "@/features/auth/types/user.types";
import userAvatar from "@/assets/images/user.png";
import { navLinks } from "@/constants/navLinks";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(() => getUser());

  const isLoggedIn = Boolean(getToken() && user);
  const isAdmin = getRole() === "ADMIN";
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    setUser(getUser());
  }, [location.pathname]);

  function handleLogout() {
    logOut();
    setUser(null);
    closeMobileMenu();
    navigate("/login");
  }

  const userMenuItems: MenuProps["items"] = [
    ...(user?.name
      ? [
          {
            key: "user-name",
            label: user.name,
            disabled: true,
          },
        ]
      : []),
    ...(isAdmin
      ? [
          {
            key: "dashboard",
            icon: <DashboardOutlined />,
            label: <Link to="/admin">{t.admin.dashboard}</Link>,
            onClick: closeMobileMenu,
          },
        ]
      : []),
    {
      key: "profile",
      icon: <UserOutlined />,
      label: <Link to="/profile">{t.header.profile}</Link>,
      onClick: closeMobileMenu,
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: t.header.logout,
      onClick: handleLogout,
    },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4">
        <button
          type="button"
          className="inline-flex md:hidden"
          aria-label={isMobileMenuOpen ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link
          to="/"
          className="text-xl font-bold  tracking-tight"
          onClick={closeMobileMenu}
        >
          {t.brand.name}
        </Link>

        <nav className="hidden md:block" aria-label={t.header.mainNav}>
          <ul className="flex items-center gap-8">
            {navLinks.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-brand ${
                      isActive ? "text-brand" : "text-neutral-600"
                    }`
                  }
                >
                  {t.header[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex"
            aria-label={t.header.search}
          >
            <Search size={20} />
          </button>

          <Link
            to="/wishlist"
            className="relative inline-flex"
            aria-label={t.header.wishlist}
            onClick={closeMobileMenu}
          >
            <Heart size={20} />
            <span className="absolute -top-1.5 -end-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </Link>

          <Link
            to="/cart"
            className="relative inline-flex"
            aria-label={t.header.cart}
            onClick={closeMobileMenu}
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-1.5 -end-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              0
            </span>
          </Link>

          {isLoggedIn ? (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              trigger={["click"]}
            >
              <Avatar
                src={userAvatar}
                alt={user?.name || t.header.profile}
                className="cursor-pointer border border-neutral-200"
                size={32}
              />
            </Dropdown>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-neutral-700 hover:text-brand btn-link"
              onClick={closeMobileMenu}
            >
              {t.header.login}
              </Link>
          )}
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          className="border-t border-neutral-200 bg-white md:hidden"
          aria-label={t.header.mainNav}
        >
          <ul className="mx-auto flex w-full max-w-7xl flex-col px-4 py-3">
            {navLinks.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-medium ${
                      isActive ? "text-brand" : "text-neutral-600"
                    }`
                  }
                >
                  {t.header[item.key]}
                </NavLink>
              
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
