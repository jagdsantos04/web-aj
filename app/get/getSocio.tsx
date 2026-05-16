'use client'
import MonthPicker from "@/components/myComponents/calendar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BadgeEuro, Dot, Mail, Pen, Phone, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function GetSocio() {


  const router = useRouter()
  const [newAmount, setNewAmount] = useState("45.00")
  const [newDate, setNewDate] = useState("2026-06-10")
  const [newNote, setNewNote] = useState("")

  const updatePartner = () => {
    router.push("/update")
  }

  const deletePartner = () => {
    router.push("/delete")
  }

  const postPayment = () => {
    router.push("/postpayment")
  }

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40">
        <div className="bg-gradient-to-r from-aj-red via-aj-yellow to-aj-blue px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-100/70">Sócio</p>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">José Santos</h1>
              <p className="mt-2 text-sm text-slate-100/75">Sócio nº 21 • Membro em dia</p>
            </div>

            {/* <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="h-12 rounded-full border-white/20 bg-white/10 px-5 text-white transition hover:border-white/30 hover:bg-white/15 cursor-pointer"
                onClick={updatePartner}
              >
                Editar sócio
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-full border-white/20 bg-white/10 px-5 text-white transition hover:border-white/30 hover:bg-white/15 cursor-pointer"
                onClick={deletePartner}
              >
                Eliminar
              </Button>
            </div> */}
          </div>
        </div>

        <div className="grid gap-6 bg-slate-950 px-6 py-6 sm:grid-cols-2 sm:px-8 sm:py-8">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-lg">
            <div className="flex items-center gap-4">
              <Avatar className="size-16 rounded-3xl border border-white/10 bg-slate-900 shadow-xl">
                <AvatarFallback className="bg-aj-red">
                  <span className="text-aj-yellow font-bold text-2xl sm:text-4xl">J</span>
                  <span className="text-aj-blue font-bold text-2xl sm:text-4xl">S</span>
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300/80">Perfil</p>
                <p className="mt-2 text-xl font-semibold text-white">José Santos</p>
                <p className="text-sm text-slate-300/70">Sócio Nº 21</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
                <p className="mt-1 text-sm text-slate-100">jagdsantos04@gmail.com</p>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Telefone</p>
                <p className="mt-1 text-sm text-slate-100">966330225</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-lg">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300/80">Resumo</p>
                <p className="mt-2 text-xl font-semibold text-white">Último pagamento</p>
              </div>
              <div className="rounded-3xl bg-sky-500/15 px-3 py-2 text-sm font-semibold text-sky-200">
                Atualizado
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Valor</p>
                <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                  <BadgeEuro className="size-4 text-sky-300" /> 45,00 €
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Próximo vencimento</p>
                <p className="mt-1 text-sm text-slate-100">10 Jun 2026</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-slate-950/95 grid gap-6 bg-slate-950 px-6 py-6 sm:grid-cols-2 sm:px-8 sm:py-8">
          {/* <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur-lg">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300/80">Novo pagamento</p>
                <p className="mt-2 text-base text-slate-200">Adicione um pagamento rápido e mantenha o histórico atualizado.</p>
              </div>
              <Button
                variant="secondary"
                className="rounded-full bg-slate-800 px-5 py-3 text-white hover:bg-slate-700 cursor-pointer"
                type="button"
              >
                Novo pagamento
              </Button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <label className="space-y-2 rounded-3xl bg-slate-950/70 p-4">
                <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Valor</span>
                <input
                  type="text"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-sky-400"
                />
              </label>
              <label className="space-y-2 rounded-3xl bg-slate-950/70 p-4">
                <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Vencimento</span>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-sky-400"
                />
              </label>
              <label className="space-y-2 rounded-3xl bg-slate-950/70 p-4 sm:col-span-3">
                <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Descrição</span>
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Ex: Mensalidade Maio"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-sky-400"
                />
              </label>
            </div>
          </div> */}

          <div >
            <MonthPicker staticCalendar={true} />
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-lg">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300/80">Resumo</p>
                <p className="mt-2 text-xl font-semibold text-white">Registo de pagamentos</p>
              </div>
              <div onClick={postPayment} className="cursor-pointer whitespace-nowrap rounded-3xl bg-sky-500/15 px-3 py-2 text-sm font-semibold text-sky-200">
                + Pagamento
              </div>
            </div>

            <div className="overflow-y-auto h-[180px] scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-900 mt-6 grid gap-4">
              <div className="rounded-3xl bg-slate-950/70 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Valor</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    <BadgeEuro className="size-4 text-sky-300" /> 6,00 €
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">09/05/2026</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    Jan - Jun
                  </p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Valor</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    <BadgeEuro className="size-4 text-sky-300" /> 6,00 €
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">09/05/2026</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    Jan - Jun
                  </p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Valor</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    <BadgeEuro className="size-4 text-sky-300" /> 6,00 €
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">09/05/2026</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    Jan - Jun
                  </p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Valor</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    <BadgeEuro className="size-4 text-sky-300" /> 6,00 €
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">09/05/2026</p>
                  <p className="mt-1 flex items-center gap-2 text-xl font-semibold text-white">
                    Jan - Jun
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 bg-slate-950/95 px-6 py-6 sm:px-8">
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Ações do sócio</p>
              <p className="mt-2 text-base text-slate-200">Aqui podes gerir o sócio.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                className="rounded-full bg-slate-800 px-5 py-3 text-white hover:bg-slate-700 cursor-pointer"
                onClick={updatePartner}
              >
                Editar inscrição
              </Button>
              <Button
                variant="destructive"
                className="rounded-full px-5 py-3 text-white cursor-pointer"
                onClick={deletePartner}
              >
                Eliminar sócio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}