'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "./header";
import Socio from "./Socio";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronUp, Search, Users, Plus } from "lucide-react";

const socios = [
  { id: 1, name: "José Santos" },
  { id: 2, name: "Madalena Lourenço" },
  { id: 3, name: "João Pereira" },
  { id: 4, name: "Vicente Santos" },
  { id: 5, name: "Carlos Oliveira" },
  { id: 6, name: "Teresa Santos" },
  { id: 7, name: "Pedro Ferreira" },
  { id: 8, name: "Luísa Gomes" },
  { id: 9, name: "Miguel Alves" },
  { id: 10, name: "Alexandrina Raimundo" },
];

export default function Home() {
  const router = useRouter();
  const [filter, setFilter] = useState("");

  const filteredSocios = socios.filter(s =>
    s.name.toLowerCase().includes(filter.toLowerCase())
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewSocio = () => {
    router.push("/post");
  };

  return (
    <div className="mx-auto max-w-5xlmin-h-screen bg-slate-950/50">
      {/* Header */}
      <div className="z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between w-full gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-sky-500/15 p-2.5 border border-sky-500/30">
                <Users className="size-6 text-sky-400" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Sócios</h1>
                <p className="text-sm text-slate-400 mt-1">{filteredSocios.length} sócios encontrados</p>
              </div>
            </div>
            <Button
              onClick={handleNewSocio}
              className="rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white px-5 py-2.5 flex items-center gap-2 shadow-lg shadow-sky-500/30 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer"
            >
              <Plus className="size-5" />
              <span className="hidden sm:inline">Novo Sócio</span>
            </Button>
          </div>

          {/* Filtro mobile */}
          <div className="mt-4 lg:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
              <Input
                placeholder="Filtrar por nome..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-10 w-full rounded-full border border-slate-700 bg-slate-900/50 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="w-full grid gap-8 lg:grid-cols-3 px-4 sm:px-6 lg:px-8 py-8">
        {/* Lista de sócios */}
        <div className="lg:col-span-2">
          {filteredSocios.length === 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-slate-900/50 p-12 text-center">
              <div className="rounded-full bg-slate-800/50 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="size-8 text-slate-500" />
              </div>
              <p className="text-slate-300 font-medium">Nenhum sócio encontrado</p>
              <p className="text-slate-400 text-sm mt-2">Tente outro termo de busca</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSocios.map((s) => (
                <Socio key={s.id} name={s.name} id={s.id} />
              ))}
            </div>
          )}
        </div>

        {/* Painel lateral de filtros */}
        <div className="hidden lg:block self-start">
          <div className="sticky top-8 rounded-[28px] border border-white/10 bg-slate-900/95 p-6 shadow-lg shadow-slate-950/20">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Filtros</h3>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Pesquisar sócios</p>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500" />
              <Input
                placeholder="Por nome..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-10 w-full rounded-2xl border border-slate-700 bg-slate-950/80 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="border-t border-white/10 pt-4 mt-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-3">Status</p>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="rounded-lg border border-slate-700 bg-slate-950" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition">Em dia</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="rounded-lg border border-slate-700 bg-slate-950" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition">Em atraso</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="rounded-lg border border-slate-700 bg-slate-950" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition">Novo</span>
                </label>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-slate-400 font-medium mb-2">Total de sócios</p>
              <p className="text-3xl font-bold text-white">{socios.length}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Botão scroll to top */}
      <button
        onClick={scrollToTop}
        className="cursor-pointer fixed bottom-8 right-8 z-50 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 p-3 text-white shadow-lg shadow-sky-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-sky-500/50 hover:scale-110"
        aria-label="Voltar ao topo"
      >
        <ChevronUp className="size-5" />
      </button>
    </div>
  );
}
