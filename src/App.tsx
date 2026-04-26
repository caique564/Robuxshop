import { BrowserRouter, Routes, Route } from "react-router-dom"
import { RootLayout } from "./components/layout/RootLayout"
import { DashboardLayout } from "./components/layout/DashboardLayout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Catalog from "./pages/Catalog"
import PublicProfile from "./pages/PublicProfile"
import Overview from "./pages/Dashboard/Overview"
import Purchases from "./pages/Dashboard/Purchases"
import RobloxPurchases from "./pages/Dashboard/RobloxPurchases"
import Questions from "./pages/Dashboard/Questions"
import Sales from "./pages/Dashboard/Sales"
import Wallet from "./pages/Dashboard/Wallet"
import Favorites from "./pages/Dashboard/Favorites"
import Settings from "./pages/Dashboard/Settings"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/u/:username" element={<PublicProfile />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="purchases" element={<Purchases />} />
            <Route path="roblox" element={<RobloxPurchases />} />
            <Route path="questions" element={<Questions />} />
            <Route path="sales" element={<Sales />} />
            <Route path="wallet" element={<Wallet />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

