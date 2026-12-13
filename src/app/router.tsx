import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { ProtectedRoute } from '@/app/ProtectedRoute'
import { AdminProtectRoute } from '@/app/AdminProtectRoute'
import { AdminLayout } from '@/features/admin/layouts/AdminLayout'
import { AdminDashboard } from '@/features/admin/pages/AdminDashboard'
import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { Login } from '@/features/auth/pages/Login'
import { SignUp } from '@/features/auth/pages/SignUp'
import { CartPage } from '@/features/cart/pages/CartPage'
import { HomePage } from '@/features/home/pages/HomePage'
import { AdminOrdersPage } from '@/features/orders/pages/AdminOrdersPage'
import { AdminCategoriesPage } from '@/features/categories/pages/AdminCategoriesPage'
import { AdminAddCategoryPage } from '@/features/categories/pages/AdminAddCategoryPage'
import { ProductsPage } from '@/features/products/pages/ProductsPage'
import { ProductDetailsPage } from '@/features/products/pages/ProductDetailsPage'
import { AdminProductsPage } from '@/features/products/pages/AdminProductsPage'
import { AdminAddProductPage } from '@/features/products/pages/AdminAddProductPage'
import { AdminReviewsPage } from '@/features/reviews/pages/AdminReviewsPage'
import { WishlistPage } from '@/features/wishlist/pages/WishlistPage'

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
