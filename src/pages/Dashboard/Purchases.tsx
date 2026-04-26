import { useState } from "react"
import { Copy, RefreshCw, MessageCircle, AlertTriangle, ShieldCheck, CheckCircle2, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const purchases = [
  {
    id: "OP-849204M",
    title: "Conta Valorant Imortal + 40 Skins Premium",
    date: "14 Fev 2026, 14:32",
    price: 345.00,
    status: "Entregue",
    deliveryType: "auto",
    accessTime: "14 Fev 2026, 14:35",
    cashback: 8.50,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80"
  },
  {
    id: "OP-991244K",
    title: "GTA V Online 1 Bilhão Dinheiro (PC)",
    date: "12 Fev 2026, 09:15",
    price: 25.90,
    status: "Em processamento",
    deliveryType: "manual",
    accessTime: "-",
    cashback: null,
    image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=800&q=80"
  }
]

export default function Purchases() {
  const [selectedPurchase, setSelectedPurchase] = useState(purchases[0])
  const [showData, setShowData] = useState(false)

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Minhas Compras</h1>
        <div className="flex gap-2">
          {["Todos", "Pendente", "Pago", "Entregue", "Cancelado"].map((filter) => (
            <Badge key={filter} variant={filter === "Todos" ? "default" : "outline"} className="cursor-pointer">
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Lista de Compras */}
        <div className="w-full lg:w-1/3 flex flex-col gap-3 overflow-y-auto pr-2">
          {purchases.map(p => (
            <div 
              key={p.id}
              onClick={() => { setSelectedPurchase(p); setShowData(false); }}
              className={`p-3 rounded-xl border cursor-pointer transition-colors ${
                selectedPurchase.id === p.id 
                  ? "bg-zinc-900 border-indigo-500/50" 
                  : "bg-zinc-900/50 border-zinc-800 hover:bg-zinc-800"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-zinc-500">#{p.id}</span>
                <Badge variant={p.status === "Entregue" ? "success" : "warning"} className="text-[10px] px-1.5 py-0 h-4">
                  {p.status}
                </Badge>
              </div>
              <div className="flex gap-3">
                <img src={p.image} alt="" className="w-12 h-12 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-zinc-200 line-clamp-2 leading-tight">{p.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{p.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detalhes e Chat */}
        <div className="flex-1 flex flex-col xl:flex-row gap-6 bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
          
          {/* Informações */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-start gap-4 mb-6">
              <img src={selectedPurchase.image} alt="" className="w-20 h-20 rounded-lg object-cover" />
              <div>
                <h2 className="text-lg font-bold text-white leading-tight">{selectedPurchase.title}</h2>
                <p className="text-2xl font-bold text-indigo-400 mt-1">R$ {selectedPurchase.price.toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="bg-zinc-950 text-xs">Entrega {selectedPurchase.deliveryType === 'auto' ? 'Automática' : 'Manual'}</Badge>
                  {selectedPurchase.cashback && (
                    <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 text-xs font-medium">
                      + R$ {selectedPurchase.cashback.toFixed(2)} Cashback
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {selectedPurchase.status === 'Entregue' && (
              <div className="bg-zinc-950 rounded-lg border border-zinc-800 p-4 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-zinc-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> Dados Recebidos
                  </h3>
                  <Button variant="outline" size="sm" onClick={() => setShowData(!showData)}>
                    {showData ? 'Ocultar' : 'Mostrar'}
                  </Button>
                </div>
                
                {showData ? (
                   <div className="space-y-3">
                     <div className="relative">
                       <input type="text" readOnly value="login_teste@gmail.com" className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-sm text-zinc-300 font-mono" />
                       <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-7 w-7 text-zinc-400 hover:text-white">
                         <Copy className="w-3 h-3" />
                       </Button>
                     </div>
                     <div className="relative">
                       <input type="text" readOnly value="SenhaMuitoForte123!" className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-sm text-zinc-300 font-mono" />
                       <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-7 w-7 text-zinc-400 hover:text-white">
                         <Copy className="w-3 h-3" />
                       </Button>
                     </div>
                     <p className="text-xs text-zinc-500 mt-2">Último acesso: {selectedPurchase.accessTime}</p>
                   </div>
                ) : (
                  <div className="h-20 flex items-center justify-center border border-dashed border-zinc-800 rounded bg-zinc-900/50">
                    <p className="text-sm text-zinc-500">Dados confidenciais ocultos</p>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-6">
               <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={() => {}}>
                 <RefreshCw className="w-4 h-4 mr-2" /> Comprar Novamente
               </Button>
               {selectedPurchase.status === 'Entregue' && (
                 <Button variant="outline" className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
                   Avaliar (Ganhe Moedas)
                 </Button>
               )}
            </div>

            <div className="border-t border-zinc-800 pt-6">
              <h3 className="font-semibold text-zinc-200 mb-3 text-sm">Problemas com o pedido?</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" className="text-xs bg-zinc-800">Produto não funciona</Button>
                <Button variant="secondary" size="sm" className="text-xs bg-zinc-800">Não recebi corretamente</Button>
                <Button variant="secondary" size="sm" className="text-xs bg-zinc-800 flex items-center gap-1 text-red-400">
                  <AlertTriangle className="w-3 h-3" /> Abrir Disputa
                </Button>
              </div>
            </div>
          </div>

          {/* Chat Lateral */}
          <div className="w-full xl:w-96 border-l border-zinc-800 flex flex-col bg-zinc-950">
            <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-indigo-500" /> Chat c/ Vendedor
              </h3>
              <Badge variant="outline" className="text-[10px]">Resp. em ~15m</Badge>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300">
                <p className="text-xs font-bold text-indigo-400 mb-1">Sistema Automático</p>
                Olá! Seu pedido foi registrado. Use este chat para conversar com o vendedor ou tirar dúvidas.
              </div>
              <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-lg p-3 text-sm text-zinc-300 ml-8 self-end">
                 O pagamento foi confirmado. Quando recebo os dados?
              </div>
              {selectedPurchase.status === 'Entregue' && (
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 mr-8">
                  <p className="text-xs font-bold text-emerald-400 mb-1">Vendedor</p>
                  Obrigado pela compra! Os dados foram enviados automaticamente pelo sistema, aproveite.
                </div>
              )}
            </div>

            <div className="p-4 border-t border-zinc-800 bg-zinc-900">
               <div className="flex gap-2">
                 <input type="text" placeholder="Digite sua mensagem..." className="flex-1 bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500" />
                 <Button>Enviar</Button>
               </div>
               <div className="flex gap-2 mt-2">
                 <button className="text-[10px] text-zinc-400 hover:text-white bg-zinc-800 px-2 py-1 rounded">Como ativo?</button>
                 <button className="text-[10px] text-zinc-400 hover:text-white bg-zinc-800 px-2 py-1 rounded">Tenho uma dúvida</button>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
