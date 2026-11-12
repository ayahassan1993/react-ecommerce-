export type NavLinkKey = 'home' | 'shop' | 'products'

export type NavLinkItem = {
  key: NavLinkKey
  path: string
}

/** Single source for main menu links — used by desktop + mobile nav. */
export const navLinks: NavLinkItem[] = [
  { key: 'home', path: '/' },
  { key: 'shop', path: '/shop' },
  { key: 'products', path: '/products' },
]
