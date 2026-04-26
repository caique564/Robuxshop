import { Heart, Star, ShoppingCart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Favorites() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          Favoritos <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
        </h1>
        <p className="text-zinc-400">Produtos que você salvou para ver depois.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-zinc-900 border-zinc-800 overflow-hidden group">
            <div className="h-32 bg-zinc-800 relative">
              <div className="absolute top-2 right-2 z-10 space-y-2">
                <button className="w-8 h-8 rounded-full bg-zinc-900/90 backdrop-blur border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition shadow-lg">
                  <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                </button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent opacity-80" />
            </div>
            <CardContent className="p-4 pt-4 relative">
              <Badge variant="special" className="absolute -top-3 left-4 bg-zinc-800 border-zinc-700 text-zinc-300">
                GAMES
              </Badge>
              <div className="flex justify-between items-start mb-2 mt-2">
                <h3 className="font-semibold text-zinc-100 group-hover:text-indigo-400 transition-colors line-clamp-1">
                  Conta Valorant Platina
                </h3>
              </div>
              <p className="text-xs text-zinc-400 line-clamp-2 mb-3">
                Conta premium rank platina com 3 skins de phantom e 2 de vandal...
              </p>
              
              <div className="flex items-center gap-1 mb-4 text-xs text-amber-500 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-500" /> 4.9 <span className="text-zinc-500">(24 resenhas)</span>
              </div>
              
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <p className="text-xs text-zinc-500 line-through mb-0.5">R$ 150,00</p>
                  <p className="font-bold text-white">R$ 120,00</p>
                </div>
                <Button variant="default" size="sm" className="h-8 shadow-indigo-500/20 shadow-lg px-3">
                  <ShoppingCart className="w-3.5 h-3.5 mr-2" /> Comprar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
