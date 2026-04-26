import { useState } from "react"
import { Eye, Info, RefreshCw, XCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const robloxPurchases = [
  {
    id: "cmn6asprk0...",
    shortId: "RBX-8912A",
    date: "14 Fev 2026",
    packageStr: "Robux: 1.000",
    value: 41.00,
    status: "Pendente",
    history: [
      { time: "14 Fev 2026, 10:00", text: "Pedido criado aguardando pagamento." },
      { time: "14 Fev 2026, 10:05", text: "Pagamento Aprovado." },
      { time: "14 Fev 2026, 10:06", text: "Processando entrega via grupo." }
    ]
  },
  {
    id: "bna9klqrpt...",
    shortId: "RBX-9942B",
    date: "10 Jan 2026",
    packageStr: "Robux: 4.500",
    value: 185.00,
    status: "Entregue",
    history: [
      { time: "10 Jan 2026, 14:00", text: "Pedido criado." },
      { time: "10 Jan 2026, 14:15", text: "Entregue via gamepass." }
    ]
  }
]

export default function RobloxPurchases() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Minhas Compras Roblox</h1>
        <div className="flex gap-2">
          {["Todos", "Pendente", "Pago", "Entregue", "Cancelado"].map((filter) => (
            <Badge key={filter} variant={filter === "Todos" ? "secondary" : "outline"} className="cursor-pointer font-medium">
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-zinc-400 bg-zinc-950/50 uppercase font-semibold border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">ID Pedido</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Pacote</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody>
              {robloxPurchases.map((o, idx) => (
                <tr key={idx} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-mono text-zinc-300">{o.id}</td>
                  <td className="px-6 py-4 text-zinc-400">{o.date}</td>
                  <td className="px-6 py-4 font-bold text-emerald-400">{o.packageStr}</td>
                  <td className="px-6 py-4 font-semibold text-white">R$ {o.value.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <Badge variant={o.status === 'Entregue' ? 'success' : o.status === 'Pendente' ? 'warning' : 'default'} className="text-[10px]">
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-indigo-400 hover:text-indigo-300" onClick={() => setSelectedOrder(o)}>
                      <Eye className="w-4 h-4 mr-2" /> Detalhes
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* order details modal/panel simulation */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 w-full max-w-2xl rounded-xl shadow-2xl flex flex-col">
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white">Detalhes do Pedido {selectedOrder.shortId}</h2>
                <p className="text-sm text-zinc-400">Comprado em {selectedOrder.date}</p>
              </div>
              <button className="text-zinc-400 hover:text-white" onClick={() => setSelectedOrder(null)}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-zinc-950 p-4 rounded border border-zinc-800">
                   <p className="text-xs text-zinc-500 mb-1">Pacote Comprado</p>
                   <p className="text-xl font-bold text-emerald-400">{selectedOrder.packageStr}</p>
                 </div>
                 <div className="bg-zinc-950 p-4 rounded border border-zinc-800">
                   <p className="text-xs text-zinc-500 mb-1">Total Pago</p>
                   <p className="text-xl font-bold text-white">R$ {selectedOrder.value.toFixed(2)}</p>
                 </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-4">Acompanhamento</h3>
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-700 before:to-transparent">
                  {selectedOrder.history.map((h: any, i: number) => (
                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white bg-zinc-800 group-[.is-active]:bg-indigo-500 text-zinc-500 group-[.is-active]:text-emerald-50 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow flex-col items-center justify-center pointer-events-none"></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-3 rounded border border-zinc-800 bg-zinc-900 shadow text-sm text-zinc-300">
                         <div className="text-xs text-zinc-500 mb-1">{h.time}</div>
                         {h.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-zinc-800 flex justify-between items-center bg-zinc-950/50">
               <div className="flex gap-2">
                 <Button variant="outline" className="border-zinc-700 text-zinc-300">Solicitar Suporte</Button>
                 {selectedOrder.status === 'Entregue' && (
                   <Button variant="outline" className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10">Avaliar Compra</Button>
                 )}
               </div>
               <Button className="bg-indigo-600 hover:bg-indigo-700">Comprar Novamente</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
