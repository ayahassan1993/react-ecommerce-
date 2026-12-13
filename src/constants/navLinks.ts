export type NavLinkKey = 'home' | 'products'

export type NavLinkItem = {
  key: NavLinkKey
  path: string
}

/** Single source for main menu links — used by desktop + mobile nav. */
export const navLinks: NavLinkItem[] = [
  { key: 'home', path: '/' },
  { key: 'products', path: '/products' },
]
