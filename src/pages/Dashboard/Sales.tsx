import { DollarSign, Star, TrendingUp, TrendingDown, PackageCheck, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Sales() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Painel de Vendas</h1>
        <p className="text-zinc-400">Acompanhe seu desempenho e gerencie seus produtos.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Vendas no Mês</p>
            <p className="text-3xl font-bold text-white">128</p>
            <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +14% em 30d
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Receita Mensal</p>
            <p className="text-3xl font-bold text-indigo-400">R$ 2.450</p>
            <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +8% em 30d
            </p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Avaliação Média</p>
            <p className="text-3xl font-bold text-white flex items-center gap-2">
              4.9 <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            </p>
            <p className="text-xs text-zinc-400 mt-2">Baseado em 84 reviews</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <p className="text-sm text-zinc-400 font-medium mb-1">Reembolsos</p>
            <p className="text-3xl font-bold text-amber-500">2</p>
            <p className="text-xs text-zinc-500 mt-2">1 pendente, 1 resolvido</p>
          </CardContent>
        </Card>
      </div>

      {/* Recents */}
      <h2 className="text-lg font-semibold text-zinc-200 mt-8 mb-4">Vendas Recentes</h2>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-zinc-950/50 text-zinc-400 text-xs uppercase tracking-wider border-b border-zinc-800">
            <tr>
              <th className="px-6 py-4 font-medium">Produto</th>
              <th className="px-6 py-4 font-medium">Data</th>
              <th className="px-6 py-4 font-medium">Comprador</th>
              <th className="px-6 py-4 font-medium">Valor</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-zinc-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-zinc-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center">
                      <PackageCheck className="w-4 h-4 text-zinc-400" />
                    </div>
                    Minecraft Full Access
                  </div>
                </td>
                <td className="px-6 py-4 text-zinc-400">Hoje, 14:00</td>
                <td className="px-6 py-4 text-indigo-400 hover:text-indigo-300 cursor-pointer">@player{i}</td>
                <td className="px-6 py-4 font-medium text-white">R$ 50,00</td>
                <td className="px-6 py-4">
                  <Badge variant={i % 2 === 0 ? "default" : "special"}>
                    {i % 2 === 0 ? 'Concluído' : 'Pendente'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
