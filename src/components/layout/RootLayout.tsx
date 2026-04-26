import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans selection:bg-indigo-500/30">
      <Header />
      <main className="flex-1 flex flex-col relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
