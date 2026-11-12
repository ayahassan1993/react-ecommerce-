import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../core/layout/MainLayout";
import { Login } from "../pages/auth/Login";
import { SignUp } from "../pages/auth/SignUp";
import { CartPage } from "../pages/cart/CartPage";
import { HomePage } from "../pages/home/HomePage";
import { ProductsPage } from "../pages/products/ProductsPage";
import { ShopPage } from "../pages/shop/ShopPage";
import { WishlistPage } from "../pages/wishlist/WishlistPage";
import { ProtectedRoute } from "./protectedRoute";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="products" element={<ProductsPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="cart" element={<CartPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
