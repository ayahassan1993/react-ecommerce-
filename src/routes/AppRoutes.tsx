import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/layout/MainLayout'
import { Login } from '../pages/auth/Login'
import { SignUp } from '../pages/auth/SignUp'
import { CartPage } from '../pages/cart/CartPage'
import { HomePage } from '../pages/home/HomePage'
import { ProductsPage } from '../pages/products/ProductsPage'
import { ProductDetailsPage } from '../pages/products/ProductDetailsPage'
import { WishlistPage } from '../pages/wishlist/WishlistPage'
import { ProtectedRoute } from './protectedRoute'
import { AdminProtectRoute } from './adminProtectRoute'
import { AdminLayout } from '@/admin/admin-layout'
import { AdminDashboard } from '@/admin/dashboard/AdminDashboard'
import { AdminProductsPage } from '@/admin/products/AdminProductsPage'
import { AdminAddProductPage } from '@/admin/products/AdminAddProductPage'
import { AdminCategoriesPage } from '@/admin/categories/AdminCategoriesPage'
import { AdminAddCategoryPage } from '@/admin/categories/AdminAddCategoryPage'
import { AdminOrdersPage } from '@/admin/orders/AdminOrdersPage'
import { AdminReviewsPage } from '@/admin/reviews/AdminReviewsPage'
import { AdminUsersPage } from '@/admin/AdminUsersPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="cart" element={<CartPage />} />
        </Route>
      </Route>

      <Route element={<AdminProtectRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="products/add" element={<AdminAddProductPage />} />
          <Route path="products/edit/:id" element={<AdminAddProductPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="categories/add" element={<AdminAddCategoryPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="reviews" element={<AdminReviewsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
