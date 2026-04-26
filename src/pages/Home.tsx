import { Link } from "react-router-dom"
import { Search, Gamepad2, Gift, UserCircle, Star, Sparkles, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const categories = [
  { name: "Contas", icon: UserCircle, count: "12.4k", color: "text-indigo-400" },
  { name: "Gamepasses", icon: Sparkles, count: "8.2k", color: "text-purple-400" },
  { name: "Itens Digitais", icon: Gamepad2, count: "45.1k", color: "text-emerald-400" },
  { name: "Serviços", icon: Star, count: "3.7k", color: "text-amber-400" },
  { name: "Gift Cards", icon: Gift, count: "9.8k", color: "text-red-400" },
]

const featuredProducts = [
  { id: 1, title: "Conta Valorant Imortal + Skins", price: 250.00, oldPrice: 300.00, rating: 4.9, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80", type: "Conta", auto: true },
  { id: 2, title: "Minecraft Java + Bedrock Edition", price: 85.90, oldPrice: 120.00, rating: 5.0, image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&q=80", type: "Key", auto: true },
  { id: 3, title: "Roblox 4500 Robux - Entrega 5 min", price: 185.00, rating: 4.8, image: "https://images.unsplash.com/photo-1629851603525-46aaacb7b51b?w=800&q=80", type: "Gift Card", auto: false },
  { id: 4, title: "EloJob LoL - Do Ferro ao Ouro", price: 45.00, rating: 4.7, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80", type: "Serviço", auto: false },
]

export default function Home() {
  return (
    <div className="flex-1 pb-20">
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/40 to-purple-900/40 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600&q=80')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
        
        <div className="container relative z-10 text-center px-4">
          <Badge className="mb-4 bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 border-indigo-500/30 font-medium px-3 py-1 text-sm">
            🔥 Oferta de Inverno: 20% OFF em Gift Cards
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-400">Universo Gamer</span><br /> em Um Só Lugar
          </h1>
          <p className="text-lg text-zinc-300 mb-8 max-w-2xl mx-auto">
            Compre e venda contas, itens, serviços e gift cards com a garantia e segurança da Nexus.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 text-base shadow-[0_0_20px_rgba(37,99,235,0.4)]" asChild>
              <Link to="/catalog">Explorar Marketplace</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-zinc-700 bg-zinc-900/50 backdrop-blur" asChild>
              <Link to="/login">Começar a Vender</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-12">
        {/* Atividade Section / Tabela */}
        <section className="mb-16 -mt-20 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Produtos Ativos", value: "85.4K+" },
              { label: "Categorias", value: "24" },
              { label: "Com Cashback", value: "12K+" },
              { label: "Entrega Automática", value: "65%" },
              { label: "Usuários Online", value: "1,248" },
            ].map((stat, i) => (
              <Card key={i} className="bg-zinc-900/80 backdrop-blur border-zinc-800 text-center py-6 shadow-xl">
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">{stat.label}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Categorias Principais */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
              Categorias Populares
            </h2>
            <Link to="/catalog" className="text-sm font-medium text-indigo-400 hover:text-indigo-300">Ver todas</Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <Card key={i} className="group cursor-pointer hover:border-zinc-600 transition-colors bg-zinc-900/50 hover:bg-zinc-800/80">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className={`p-4 rounded-2xl bg-zinc-950 shadow-inner group-hover:scale-110 transition-transform ${cat.color}`}>
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-200">{cat.name}</h3>
                    <p className="text-xs text-zinc-500">{cat.count} anúncios</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Em Destaque */}
        <section className="mb-16">
           <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
              Produtos em Destaque
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group">
                <Card className="h-full bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-colors">
                  <div className="aspect-[4/3] relative overflow-hidden bg-zinc-800">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 flex flex-col gap-2">
                      <Badge variant="secondary" className="bg-zinc-900/80 backdrop-blur">{product.type}</Badge>
                      {product.auto && <Badge className="bg-emerald-500/80 hover:bg-emerald-500/90 backdrop-blur">Envio Auto</Badge>}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-zinc-200 line-clamp-2 mb-2 group-hover:text-indigo-400 transition-colors">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <div className="flex items-center gap-1 font-bold text-lg text-white">
                          R$ {product.price.toFixed(2)}
                        </div>
                        {product.oldPrice && (
                          <div className="text-xs text-zinc-500 line-through">
                            R$ {product.oldPrice.toFixed(2)}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 text-sm font-medium bg-amber-400/10 px-2 py-1 rounded-md">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {product.rating}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
        
        {/* Avaliações do Site */}
        <section className="py-12 border-t border-zinc-800/50">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">Comunidade Confiável</h2>
            <div className="flex justify-center items-center gap-2 text-2xl font-bold text-amber-400 mb-2">
              4.9/5 <Star className="w-6 h-6 fill-current" />
            </div>
            <p className="text-zinc-400">Baseado em +100.000 avaliações de compradores</p>
          </div>
        </section>

      </div>

      {/* AI Bot Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-900/50 hover:scale-105 active:scale-95 transition-all text-white z-50">
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  )
}
