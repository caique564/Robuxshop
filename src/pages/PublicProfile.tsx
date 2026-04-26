import { Star, MapPin, Calendar, ExternalLink, ShieldCheck, Gamepad2, ShoppingCart, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function PublicProfile() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Cover / Header */}
      <div className="relative rounded-xl overflow-hidden mb-8 border border-zinc-800">
        <div className="h-48 bg-gradient-to-r from-indigo-900 to-indigo-900"></div>
        <div className="bg-zinc-900 px-6 pb-6 pt-16 relative">
          <div className="absolute -top-12 left-6">
            <div className="w-24 h-24 rounded-full bg-zinc-800 border-4 border-zinc-900 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
              N
            </div>
            <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-2 border-zinc-900 rounded-full"></div>
          </div>
          
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 ml-32 md:ml-32">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                NexusGamer
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </h1>
              <p className="text-zinc-400 text-sm mt-1">Nível Prata • Último acesso há 26 min</p>
              
              <div className="flex gap-4 mt-3 text-sm text-zinc-300">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                  <span className="font-semibold text-white">4.8</span>
                  <span className="text-zinc-500">(152)</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <Calendar className="w-4 h-4" /> Desde Fev 2025
                </div>
                <div className="hidden sm:flex items-center gap-1 text-zinc-400">
                  <MapPin className="w-4 h-4" /> Brasil
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800">
                 Denunciar
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                Enviar Mensagem
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Stats & Rep */}
        <div className="space-y-6">
          <Card className="bg-zinc-900 border-zinc-800">
             <CardContent className="p-6">
               <h3 className="text-lg font-bold text-white mb-4">Reputação</h3>
               
               <div className="flex items-center justify-between mb-4">
                 <div>
                   <p className="text-3xl font-bold text-white">4.8</p>
                   <p className="text-sm text-zinc-400">de 5.0</p>
                 </div>
                 <div className="text-right">
                   <p className="text-lg font-bold text-emerald-400">96%</p>
                   <p className="text-sm text-zinc-400">Positivas</p>
                 </div>
               </div>
               
               <div className="space-y-2 mb-6">
                 {/* Reputation Bar */}
                 <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden flex">
                    <div className="bg-emerald-500 h-full" style={{ width: '96%' }}></div>
                    <div className="bg-zinc-400 h-full" style={{ width: '2%' }}></div>
                    <div className="bg-red-500 h-full" style={{ width: '2%' }}></div>
                 </div>
                 <div className="flex justify-between text-xs text-zinc-400 mt-1 px-1">
                   <span>96%</span>
                   <span>2%</span>
                   <span>2%</span>
                 </div>
               </div>

               <div className="space-y-3 pt-4 border-t border-zinc-800">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Positivas (Total)</span>
                    <span className="text-white font-medium">145</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Neutras (Total)</span>
                    <span className="text-white font-medium">4</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Negativas (Total)</span>
                    <span className="text-white font-medium">3</span>
                  </div>
               </div>
             </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
             <CardContent className="p-6">
               <h3 className="text-lg font-bold text-white mb-4">Performance</h3>
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                   <MessageSquare className="w-5 h-5 text-indigo-400 mb-2" />
                   <p className="text-2xl font-bold text-white">42</p>
                   <p className="text-xs text-zinc-500">Perguntas f</p>
                 </div>
                 <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                   <Gamepad2 className="w-5 h-5 text-purple-400 mb-2" />
                   <p className="text-2xl font-bold text-white">18</p>
                   <p className="text-xs text-zinc-500">Compras</p>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>

        {/* Info Direita - Anúncios/Avaliações */}
        <div className="lg:col-span-2 space-y-8">
           
           <div>
             <div className="flex justify-between items-end mb-4">
               <h2 className="text-xl font-bold text-white">Anúncios do Vendedor</h2>
               <select className="h-9 rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-white focus:outline-none">
                 <option>Mais recentes</option>
                 <option>Mais populares</option>
               </select>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Card className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors">
                  <div className="flex gap-4 p-4">
                    <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80" className="w-24 h-24 rounded object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-zinc-200 line-clamp-2">Skins Raras Valorant + Rank Platina</h3>
                      <p className="text-lg font-bold text-white mt-1">R$ 150,00</p>
                      <div className="flex justify-between items-center mt-2">
                        <Badge variant="outline" className="text-[10px]">Conta</Badge>
                        <ShoppingCart className="w-4 h-4 text-zinc-500 hover:text-indigo-400 cursor-pointer" />
                      </div>
                    </div>
                  </div>
               </Card>
               <Card className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors">
                  <div className="flex gap-4 p-4">
                    <img src="https://images.unsplash.com/photo-1629851603525-46aaacb7b51b?w=800&q=80" className="w-24 h-24 rounded object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-zinc-200 line-clamp-2">Roblox 800 Robux - Envio via GP</h3>
                      <p className="text-lg font-bold text-white mt-1">R$ 35,00</p>
                      <div className="flex justify-between items-center mt-2">
                        <Badge variant="outline" className="text-[10px]">Gift</Badge>
                        <ShoppingCart className="w-4 h-4 text-zinc-500 hover:text-indigo-400 cursor-pointer" />
                      </div>
                    </div>
                  </div>
               </Card>
             </div>
           </div>

           <div>
             <h2 className="text-xl font-bold text-white mb-4">Avaliações Recentes</h2>
             <div className="space-y-4">
               {[1, 2, 3].map((v) => (
                 <div key={v} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
                   <div className="flex justify-between items-start mb-2">
                     <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-white text-xs">C</div>
                       <div>
                         <p className="text-sm font-medium text-zinc-200">Comprador Anonimo</p>
                         <p className="text-xs text-zinc-500">Há 2 dias</p>
                       </div>
                     </div>
                     <div className="flex text-amber-400">
                       <Star className="w-4 h-4 fill-current" />
                       <Star className="w-4 h-4 fill-current" />
                       <Star className="w-4 h-4 fill-current" />
                       <Star className="w-4 h-4 fill-current" />
                       <Star className="w-4 h-4 fill-current" />
                     </div>
                   </div>
                   <p className="text-sm text-zinc-300">Entrega rápida e vendedor super atencioso. Recomendo a todos da plataforma!</p>
                   <div className="mt-3 p-2 bg-zinc-950 rounded flex items-center gap-2">
                     <ExternalLink className="w-3 h-3 text-zinc-500" />
                     <p className="text-xs text-zinc-500 truncate">Skins Raras Valorant + Rank Platina</p>
                   </div>
                 </div>
               ))}
             </div>
             <Button variant="outline" className="w-full mt-4 border-zinc-800 text-zinc-300 hover:bg-zinc-800">
               Ver todas as avaliações
             </Button>
           </div>
        </div>
      </div>
    </div>
  )
}
