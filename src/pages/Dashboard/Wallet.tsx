import { Wallet as WalletIcon, ArrowDownToLine, ArrowUpRight, History, CreditCard, PiggyBank } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Wallet() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Carteira & Saldo</h1>
        <p className="text-zinc-400">Gerencie seu dinheiro, saques e depósitos.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Balance */}
          <div className="bg-gradient-to-br from-indigo-900/60 to-zinc-900 border border-indigo-500/20 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-zinc-300 font-medium mb-2 flex items-center gap-2">
                  Saldo Disponível <WalletIcon className="w-4 h-4 text-indigo-400" />
                </p>
                <h2 className="text-4xl font-bold text-white">R$ 1.245,50</h2>
              </div>
              <Button variant="default" className="gap-2">
                <ArrowDownToLine className="w-4 h-4" /> Sacar
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-indigo-500/10 relative z-10">
              <div>
                <p className="text-xs text-zinc-400 mb-1">A liberar</p>
                <p className="font-semibold text-emerald-400">R$ 350,00</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400 mb-1">Cashback ganho</p>
                <p className="font-semibold text-purple-400">R$ 85,20</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
            Ações Rápidas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button className="flex flex-col items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:bg-zinc-800/80 transition-colors">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-1">
                <ArrowDownToLine className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-300">Depositar</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:bg-zinc-800/80 transition-colors">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-1">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-300">Sacar</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:bg-zinc-800/80 transition-colors">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mb-1">
                <CreditCard className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-300">Cartões</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:bg-zinc-800/80 transition-colors">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mb-1">
                <PiggyBank className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-300">Cupom</span>
            </button>
          </div>
        </div>

        {/* Financial History */}
        <div>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <History className="w-4 h-4 text-zinc-400" /> Histórico Recente
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0">
              <div className="space-y-4">
                {[
                  { title: "Saque PIX", date: "Ontem, 15:30", amount: "-R$ 150,00", type: "out" },
                  { title: "Venda Concluída", date: "Ontem, 09:12", amount: "+R$ 45,00", type: "in" },
                  { title: "Cashback Pix", date: "12 Mar, 10:00", amount: "+R$ 5,00", type: "in" },
                  { title: "Compra Aprovada", date: "10 Mar, 18:20", amount: "-R$ 29,90", type: "out" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/50">
                    <div>
                      <p className="text-sm font-medium text-zinc-200">{item.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.date}</p>
                    </div>
                    <p className={`text-sm font-bold ${item.type === 'in' ? 'text-emerald-400' : 'text-zinc-300'}`}>
                      {item.amount}
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 text-xs">
                Ver tudo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
