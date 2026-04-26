import { User, Bell, Shield, Key, Sparkles, Smartphone, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Configurações</h1>
        <p className="text-zinc-400">Gerencie sua conta, preferências e segurança.</p>
      </div>

      <div className="flex gap-6 mt-8 flex-col lg:flex-row">
        {/* Navigation Sidebar inside Settings */}
        <div className="w-full lg:w-64 shrink-0 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-indigo-600/10 text-indigo-400">
            <User className="w-4 h-4" /> Perfil
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition">
            <Shield className="w-4 h-4" /> Segurança
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition">
            <Bell className="w-4 h-4" /> Notificações
          </button>
           <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition">
            <Sparkles className="w-4 h-4" /> Personalização
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          <Card className="bg-zinc-900 border-zinc-800">
             <CardContent className="p-6">
               <h2 className="text-lg font-semibold text-white mb-4">Informações Públicas</h2>
               
               <div className="flex items-center gap-6 mb-6 pb-6 border-b border-zinc-800/50">
                  <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                    O
                  </div>
                  <div>
                    <Button variant="outline" size="sm" className="mb-2">Alterar Avatar</Button>
                    <p className="text-xs text-zinc-500">Recomendado: 256x256px, max 2MB.</p>
                  </div>
               </div>

               <div className="space-y-4">
                 <div>
                   <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">Apelido (Nome de exibição)</label>
                   <Input defaultValue="Overlord" />
                   <p className="text-[10px] text-zinc-500 mt-1">Isso será visível para todos os usuários da plataforma.</p>
                 </div>
                 
                 <div>
                   <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">Bio</label>
                   <textarea 
                    className="w-full h-24 bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500 transition-shadow resize-none"
                    placeholder="Conta um pouco sobre você..."
                   ></textarea>
                 </div>
               </div>
             </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
             <CardContent className="p-6">
               <h2 className="text-lg font-semibold text-white mb-4">Dados Pessoais</h2>
               
               <div className="space-y-4">
                 <div>
                   <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 block">Nome Completo</label>
                   <Input defaultValue="João da Silva" />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1"><Mail className="w-3 h-3"/> E-mail</label>
                     <Input defaultValue="joao@example.com" disabled className="opacity-50 cursor-not-allowed" />
                   </div>
                   <div>
                     <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1"><Smartphone className="w-3 h-3"/> Telefone</label>
                     <Input placeholder="(00) 00000-0000" />
                   </div>
                 </div>
               </div>
             </CardContent>
          </Card>

          <div className="flex justify-end pt-4">
            <Button variant="default" className="shadow-indigo-500/20 shadow-lg px-8">Salvar Alterações</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
