import { Link } from "react-router-dom"

export function Footer() {
  return (
    <footer className="w-full bg-[#09090b] border-t border-[#27272a] px-8 py-4 flex justify-between items-center z-20 mt-12">
      <div className="flex gap-4">
        <Link to="#" className="text-[10px] text-zinc-500 hover:text-zinc-300 uppercase tracking-wider font-bold">Termos de Uso</Link>
        <Link to="#" className="text-[10px] text-zinc-500 hover:text-zinc-300 uppercase tracking-wider font-bold">Privacidade</Link>
        <Link to="#" className="text-[10px] text-zinc-500 hover:text-zinc-300 uppercase tracking-wider font-bold">Suporte</Link>
      </div>
      <div className="text-[10px] text-zinc-600 font-medium">Nexus Shop © {new Date().getFullYear()} • Professional Digital Goods Platform</div>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1">
          <span className="text-xs">⭐</span>
          <span className="text-[10px] font-bold">4.9/5 Reputação</span>
        </span>
      </div>
    </footer>
  )
}
