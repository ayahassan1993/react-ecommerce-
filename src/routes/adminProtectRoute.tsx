import { getRole } from "@/services/auth"
import { Navigate, Outlet, useLocation } from "react-router-dom"

export function AdminProtectRoute() {
    const userRole = getRole()
    const location = useLocation()
    if (userRole !== "ADMIN") {
      return <Navigate to="/" replace state={{ from: location }} />
    }
  
    return <Outlet /> 
  }