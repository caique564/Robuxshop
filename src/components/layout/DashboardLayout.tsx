import { Outlet, Link, useLocation } from "react-router-dom"
import { 
  ShoppingBag, 
  Wallet, 
  MessageSquare, 
  Heart, 
  Settings, 
  Home, 
  Gamepad2, 
  LogOut,
  LineChart
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: ShoppingBag, label: "Minhas Compras", href: "/dashboard/purchases" },
  { icon: Gamepad2, label: "Compras Roblox", href: "/dashboard/roblox" },
  { icon: MessageSquare, label: "Minhas Perguntas", href: "/dashboard/questions" },
  { icon: LineChart, label: "Minhas Vendas", href: "/dashboard/sales" },
  { icon: Wallet, label: "Carteira", href: "/dashboard/wallet" },
  { icon: Heart, label: "Favoritos", href: "/dashboard/favorites" },
  { icon: Settings, label: "Configurações", href: "/dashboard/settings" },
]

export function DashboardLayout() {
  const location = useLocation()

  return (
    <div className="flex-1 flex max-w-[1024px] mx-auto w-full pt-8 px-8 gap-8 relative z-10">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#09090b] border-r border-[#27272a] flex flex-col shrink-0 min-h-[calc(100vh-8rem)]">
        <div className="pr-6 sticky top-24">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition",
                  location.pathname === item.href 
                    ? "bg-indigo-600/10 text-indigo-400" 
                    : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          
          <div className="mt-8">
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-900/40 to-zinc-900 border border-indigo-500/30">
              <div className="text-xs text-indigo-300 font-semibold uppercase tracking-widest mb-1">Nível Bronze</div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-2">
                <div className="bg-indigo-500 h-full w-2/3"></div>
              </div>
              <p className="text-[10px] text-zinc-400">Faltam 12 compras para nível <span className="text-zinc-200">Prata</span></p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
