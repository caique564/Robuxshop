import { Filter, Search, SlidersHorizontal, Star, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
  { id: 1, title: "Conta Valorant Imortal + Skins exclusivas (Pacote 2023)", price: 250.00, oldPrice: 300.00, rating: 4.9, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80", type: "Conta", platform: "Riot Games", region: "Brasil", auto: true },
  { id: 2, title: "Minecraft Java + Bedrock Edition Original", price: 85.90, oldPrice: 120.00, rating: 5.0, image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&q=80", type: "Key", platform: "PC", region: "Global", auto: true },
  { id: 3, title: "Roblox 4500 Robux - Entrega Rápida 5 min", price: 185.00, rating: 4.8, image: "https://images.unsplash.com/photo-1629851603525-46aaacb7b51b?w=800&q=80", type: "Gift Card", platform: "Roblox", region: "Global", auto: false },
  { id: 4, title: "EloJob LoL - Do Ferro ao Ouro Seguro", price: 45.00, rating: 4.7, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80", type: "Serviço", platform: "Riot Games", region: "Brasil", auto: false },
  { id: 5, title: "Spotify Premium 3 Meses", price: 15.00, rating: 4.5, image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80", type: "Assinatura", platform: "Spotify", region: "Brasil", auto: true },
  { id: 6, title: "GTA V Premium Edition Steam", price: 35.00, oldPrice: 60.00, rating: 4.9, image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=800&q=80", type: "Gift", platform: "Steam", region: "Global", auto: true },
]

export default function Catalog() {
  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtros
          </h2>
          <button className="text-sm text-zinc-400 hover:text-white">Limpar</button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-medium text-zinc-200">Tipo de Produto</h3>
            <div className="space-y-2">
              {['Gift Card', 'Game', 'Conta', 'Assinatura', 'Serviço'].map((type) => (
                <label key={type} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
                  <input type="checkbox" className="rounded border-zinc-700 bg-zinc-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-zinc-950 h-4 w-4" />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium text-zinc-200">Plataforma</h3>
            <div className="space-y-2">
              {['Steam', 'Xbox', 'PlayStation', 'Roblox', 'Riot Games', 'Epic Games'].map((platform) => (
                <label key={platform} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
                  <input type="checkbox" className="rounded border-zinc-700 bg-zinc-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-zinc-950 h-4 w-4" />
                  {platform}
                </label>
              ))}
            </div>
          </div>
          
           <div className="space-y-2">
            <h3 className="font-medium text-zinc-200">Região</h3>
            <div className="space-y-2">
              {['Global', 'Brasil', 'América Latina', 'Europa', 'Estados Unidos'].map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
                  <input type="checkbox" className="rounded border-zinc-700 bg-zinc-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-zinc-950 h-4 w-4" />
                  {r}
                </label>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-emerald-400 cursor-pointer p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
            <input type="checkbox" className="rounded border-emerald-500/50 bg-zinc-900 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950 h-4 w-4" />
            Funciona no Brasil
          </label>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Loja de Produtos</h1>
            <p className="text-sm text-zinc-400">Mostrando 1–{products.length} de 1,248 produtos</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Buscar jogos, gift cards..." 
                className="h-10 w-full rounded-md border border-zinc-800 bg-zinc-900 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder:text-zinc-500"
              />
            </div>
            <select className="h-10 rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Mais Populares</option>
              <option>Menor Preço</option>
              <option>Maior Preço</option>
              <option>Mais Recentes</option>
              <option>Melhor Avaliação</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group flex flex-col bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-colors">
              <div className="aspect-[16/9] relative overflow-hidden bg-zinc-800 shrink-0">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge className="bg-zinc-900/90 backdrop-blur text-white border-none">{product.type}</Badge>
                  {product.auto && <Badge className="bg-emerald-500/90 backdrop-blur text-white border-none">Entrega Auto</Badge>}
                </div>
                <button className="absolute top-2 right-2 p-2 bg-zinc-900/60 hover:bg-red-500/80 rounded-full text-white backdrop-blur transition-colors opacity-0 group-hover:opacity-100">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <CardContent className="p-4 flex flex-col flex-1">
                <div className="flex gap-2 text-xs text-zinc-400 mb-2 font-medium">
                  <span>{product.platform}</span>
                  <span>•</span>
                  <span>{product.region}</span>
                </div>
                <h3 className="font-medium text-zinc-200 line-clamp-2 mb-3 group-hover:text-indigo-400 transition-colors flex-1">
                  {product.title}
                </h3>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xl text-white">R$ {product.price.toFixed(2)}</span>
                      {product.oldPrice && (
                        <span className="text-xs text-zinc-500 line-through">R$ {product.oldPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400 text-sm font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    {product.rating}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <Button variant="outline" className="w-full border-zinc-700 bg-zinc-950 text-zinc-300 hover:text-white" size="sm">
                    Ver detalhes
                  </Button>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" size="sm">
                    <ShoppingCart className="w-4 h-4 mr-2" /> Comprar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
