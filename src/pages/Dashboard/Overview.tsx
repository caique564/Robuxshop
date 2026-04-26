import { Package, CreditCard, Clock, CheckCircle, Tag, TrendingUp, AlertCircle, ShoppingCart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Visão Geral</h1>
        <p className="text-zinc-400">Acompanhe suas compras, vendas e histórico da conta.</p>
      </div>

      {/* Finanças (ESSENCIAL) */}
      <h2 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        <CreditCard className="w-5 h-5 text-indigo-500" /> Finanças
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Saldo Disponível</p>
            <p className="text-3xl font-bold text-emerald-400">R$ 145,50</p>
            <p className="text-xs text-zinc-500 mt-2">+ R$ 25,00 a liberar</p>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1 flex justify-between">
              Cashback Recebido
              <Tag className="w-4 h-4 text-purple-400" />
            </p>
            <p className="text-2xl font-bold text-white">R$ 32,80</p>
            <p className="text-xs text-purple-400 mt-2">R$ 5,00 pendentes</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Ganhos do Mês</p>
            <p className="text-2xl font-bold text-white">R$ 450,00</p>
            <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% q/ mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 border-l-amber-500">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1 flex items-center gap-2">
              Em Disputa <AlertCircle className="w-4 h-4 text-amber-500" />
            </p>
            <p className="text-2xl font-bold text-amber-500">R$ 0,00</p>
            <p className="text-xs text-zinc-500 mt-2">Nenhum reembolso aberto</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Atividade do Usuário */}
        <div>
          <h2 className="text-lg font-semibold text-zinc-200 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-500" /> Pedidos
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <Clock className="w-6 h-6 text-amber-400 mb-2" />
                <p className="text-2xl font-bold text-white">2</p>
                <p className="text-xs text-zinc-400 mt-1">Em Andamento</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <CheckCircle className="w-6 h-6 text-emerald-400 mb-2" />
                <p className="text-2xl font-bold text-white">14</p>
                <p className="text-xs text-zinc-400 mt-1">Concluídos</p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Últimas Compras</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-zinc-800 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-200 truncate">Minecraft Java Edition</p>
                    <p className="text-xs text-zinc-500">Hoje, 14:30</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">R$ 85,90</p>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">Pendente</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Notificações e Histórico Rápido */}
        <div>
          <h2 className="text-lg font-semibold text-zinc-200 mb-4">Avisos Recentes</h2>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-0">
              <div className="divide-y divide-zinc-800/50">
                <div className="p-4 hover:bg-zinc-800/30 transition-colors">
                  <p className="text-sm text-zinc-300">
                    <span className="font-semibold text-indigo-400 text-xs mr-2">MENSAGEM</span>
                    Você recebeu uma resposta do vendedor <strong>LojasOficiais</strong>
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Há 2 horas</p>
                </div>
                <div className="p-4 hover:bg-zinc-800/30 transition-colors">
                  <p className="text-sm text-zinc-300">
                    <span className="font-semibold text-emerald-400 text-xs mr-2">CASHBACK</span>
                    Saldo de R$ 5,00 de cashback liberado na sua carteira
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Ontem, 16:45</p>
                </div>
                <div className="p-4 hover:bg-zinc-800/30 transition-colors">
                  <p className="text-sm text-zinc-300">
                    <span className="font-semibold text-amber-400 text-xs mr-2">STATUS</span>
                    Seu pedido #OP-9823 está em processamento
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Ontem, 10:20</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Gráficos simples Placeholder */}
          <Card className="bg-zinc-900 border-zinc-800 mt-4">
             <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Conversão de Vendas (Resumo)</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
               <div className="flex items-end gap-2 h-24 mt-2">
                 {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                   <div key={i} className="flex-1 bg-indigo-500/20 rounded-t-sm relative group cursor-pointer hover:bg-indigo-500/40 transition-colors">
                     <div className="absolute bottom-0 w-full bg-indigo-500 rounded-t-sm transition-all" style={{ height: `${h}%` }}></div>
                   </div>
                 ))}
               </div>
               <div className="flex justify-between text-xs text-zinc-500 mt-2">
                 <span>Seg</span>
                 <span>Dom</span>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
