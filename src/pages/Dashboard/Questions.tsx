import { useState } from "react"
import { Search, ChevronDown, Check, Clock, MessageSquare, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const questions = [
  {
    id: "Q-91823",
    product: "Conta LoL Unranked Lvl 30 (NA)",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    question: "Vem com essência azul pra trocar o nick?",
    answer: "Sim, vem com cerca de 50k de EA :)",
    date: "Hoje, 14:20",
    status: "Respondida",
  },
  {
    id: "Q-91820",
    product: "Roblox 4500 Robux",
    image: "https://images.unsplash.com/photo-1629851603525-46aaacb7b51b?w=800&q=80",
    question: "Demora muito pra cair na conta via gamepass?",
    answer: null,
    date: "Ontem, 20:45",
    status: "Aguardando",
  }
]

export default function Questions() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Minhas Perguntas</h1>
          <p className="text-zinc-400">Histórico de perguntas realizadas em anúncios.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Buscar por produto ou palavra-chave..." 
            className="h-10 w-full rounded-md border border-zinc-800 bg-zinc-900 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder:text-zinc-500"
          />
        </div>
        <select className="h-10 rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option>Todos os Status</option>
          <option>Aguardando resposta</option>
          <option>Respondidas</option>
          <option>Encerradas</option>
        </select>
      </div>

      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors">
            <div className="flex flex-col sm:flex-row gap-5">
              
              <div className="w-full sm:w-48 shrink-0 space-y-3">
                <div className="aspect-video w-full rounded bg-zinc-800 overflow-hidden relative">
                  <img src={q.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200 line-clamp-1">{q.product}</h3>
                  <Button variant="link" className="text-xs h-auto p-0 text-indigo-400">Ver anúncio</Button>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/50 flex-1 relative">
                    <div className="absolute -left-2 top-4 w-2 h-2 bg-zinc-950 border-t border-l border-zinc-800/50 rotate-[-45deg]"></div>
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase">Sua Pergunta</p>
                      <p className="text-xs text-zinc-500">{q.date}</p>
                    </div>
                    <p className="text-sm text-zinc-200">{q.question}</p>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  {q.answer ? (
                    <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/20 flex-1 relative ml-8">
                       <div className="absolute -left-2 top-4 w-2 h-2 bg-[#121b33] border-b border-l border-indigo-500/20 rotate-[45deg]"></div>
                       <div className="flex items-center gap-2 mb-1">
                         <span className="text-[10px] font-bold tracking-wider text-emerald-400 uppercase flex items-center gap-1">
                           <Check className="w-3 h-3" /> Vendedor Respondeu
                         </span>
                       </div>
                       <p className="text-sm text-zinc-200">{q.answer}</p>
                    </div>
                  ) : (
                    <div className="bg-amber-900/10 p-3 rounded-lg border border-amber-500/10 flex-1 ml-8 flex items-center gap-2 text-amber-500/70">
                       <Clock className="w-4 h-4" />
                       <p className="text-sm font-medium">Aguardando resposta do vendedor...</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-zinc-800 mt-4">
                  <Button variant="outline" size="sm" className="h-8 border-zinc-700 bg-transparent text-zinc-300">Nova Pergunta</Button>
                  {q.answer && (
                    <Button variant="ghost" size="sm" className="h-8 text-zinc-400 hover:text-emerald-400">
                      <Check className="w-4 h-4 mr-2" /> Marcar como útil
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
