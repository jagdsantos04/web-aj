'use client'

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { CardSim, Dot, Mail, Pen, Phone, X } from "lucide-react";
import { useRouter } from "next/navigation";


export default function Socio({ name, id }: { name: string; id: number }) {

  const router = useRouter()

  const getPartner = () => {
    router.push("get")
  }

  const updatePartner = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    router.push("/update")
  }

  const deletePartner = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    router.push("/delete")
  }

  return (
    <div
      className="group relative cursor-pointer rounded-[28px] border border-white/10 bg-slate-950/95 p-5 m-4 flex items-center gap-4 w-full transition-all duration-300 shadow-lg shadow-slate-950/20 hover:border-white/20 hover:shadow-xl hover:shadow-sky-500/10" onClick={getPartner}
    >
      <Badge className="absolute -top-3 -left-3 rotate-[-20deg] animate-bounce bg-gradient-to-r from-sky-500 to-indigo-500 border-0 text-white font-semibold text-xs px-3 py-1 shadow-lg">
        Novo
      </Badge>

      <div className="flex items-center gap-4 flex-1">
        <Avatar className="size-14 rounded-3xl border border-white/10 bg-slate-900 shadow-lg flex-shrink-0">
          <AvatarFallback className="bg-gradient-to-br from-aj-red to-aj-red">
            <span className="text-aj-yellow font-bold text-2xl">J</span>
            <span className="text-aj-blue font-bold text-2xl">S</span>
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2 min-w-0">

            <h3 className="min-w-0 font-bold text-white text-lg truncate">
              {name}
            </h3>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="hidden sm:block text-slate-400 text-sm">•</span>
              <span className="text-slate-300 font-medium text-sm">Nº {id}</span>

              <Badge className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs hidden sm:inline-flex">
                Em dia
              </Badge>
            </div>

          </div>
          <div className="flex items-center gap-2 sm:gap-4 hidden sm:inline-flex ">
            <div className="flex items-center gap-1">
              <Mail className="size-3.5 text-slate-400 flex-shrink-0" />
              <p className="text-xs text-slate-400 truncate">jagdsantos04@gmail.com</p>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="size-3.5 text-slate-400 flex-shrink-0" />
              <p className="text-xs text-slate-400">966330225</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-1 flex-shrink-0 ">
        <Button
          variant="outline"
          size="sm"
          className="mr-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:text-sky-300 hover:bg-sky-500/20 hover:border-sky-500/50 cursor-pointer transition-all"
          onClick={updatePartner}
        >
          <Pen className="size-4" />
          <span className="hidden sm:inline text-xs ml-1">Editar</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full bg-red-500/10 border border-red-500/30 text-red-300 hover:text-red-300 hover:bg-red-500/20 hover:border-red-500/50 cursor-pointer transition-all"
          onClick={deletePartner}
        >
          <X className="size-4" />
          <span className="hidden sm:inline text-xs ml-1">Eliminar</span>
        </Button>
      </div>
    </div>
  );
}