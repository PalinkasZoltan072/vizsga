import { createRootRoute, Outlet } from "@tanstack/react-router"
import Navbar from "../components/Navbar"
import { CartProvider } from "@/context/cartContext"

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <CartProvider> 
      <div className="min-h-screen bg-white">
        <Navbar />
        <Outlet />
      </div>
    </CartProvider>
  )
} 