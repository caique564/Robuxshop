import { Link } from "react-router-dom"
import { Search, ShoppingCart, Heart, Bell, Menu, User } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#27272a] bg-[#09090b]/80 backdrop-blur-sm">
      <div className="container mx-auto px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold italic text-lg shadow-lg shadow-indigo-500/20 text-white">N</div>
            <span className="text-xl font-bold tracking-tight uppercase">Nexus<span className="text-indigo-500">Shop</span></span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link to="/catalog" className="text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white px-3 py-2 rounded-md transition italic">🛒 Catálogo Geral</Link>
          </nav>
        </div>

        <div className="flex-1 max-w-md mx-6 hidden lg:flex">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Buscar jogos, gift cards, contas..." 
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 text-xs focus:outline-none focus:border-indigo-500 transition text-[#fafafa] placeholder:text-zinc-500"
            />
            <span className="absolute right-3 top-1.5 opacity-40">🔍</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 group cursor-pointer">
            <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Saldo Nexus</div>
              <div className="text-sm font-bold text-emerald-400">R$ 0,00</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700 hover:bg-zinc-700 transition">
              <ShoppingCart className="h-4 w-4" />
            </div>
          </div>
          
          <div className="h-8 w-[1px] bg-zinc-800 hidden md:block"></div>
          
          <Link to="/login" className="hidden md:flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-[#fafafa]">Entrar</p>
              <p className="text-[10px] text-emerald-500 font-medium">● Online</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-600 border-2 border-indigo-500/30 p-0.5">
              <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center font-bold italic text-white"><User className="w-4 h-4" /></div>
            </div>
          </Link>

          <button className="md:hidden text-zinc-300">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
