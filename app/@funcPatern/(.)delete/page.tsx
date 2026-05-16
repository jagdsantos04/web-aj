
'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CircleAlert, LoaderCircle, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { cn } from "@/lib/utils"
import { Dialog, DialogOverlay } from "@/components/ui/dialog";

type FormValues = {
  name: string;
  email?: string;
  phone?: string;
  numberPatern: string;
};

export default function Home() {

  const router = useRouter()


  const { register, handleSubmit, control, watch, trigger, getValues, setError, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      numberPatern: ""
    }
  });

  const [name, setName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false)
  const [phone, setPhone] = useState<boolean>(false)
  const [numberPatern, setNumberPatern] = useState<string>("");


  const onSubmit = async () => {

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.back()
      router.push("/socios")
      //     setEdit(false)
    }, 2500)

    function formatDateToYYYYMMDD(d: Date) {
      const yyyy = d.getFullYear()
      const mm = String(d.getMonth() + 1).padStart(2, "0")
      const dd = String(d.getDate()).padStart(2, "0")
      return `${yyyy}-${mm}-${dd}`
    }
    // const playod = {
    //   id: trip.id,
    //   name: name,
    //   description: description,
    //   origin: trip.origin,
    //   destination: trip.destination,
    //   dateOrigin: date === undefined ? "" : formatDateToYYYYMMDD(date.from ?? new Date()),
    //   dateDestination: date === undefined ? "" : formatDateToYYYYMMDD(date.to ?? new Date()),
    //   members: membersForm.map((member) => (member.user.id)),
    //   country: trip.country
    // }

    // try {
    //   await updateTrips(playod)
    //   // toast.success("Viagem criada com sucesso!")
    //   setLoading(true)

    //   setTimeout(() => {
    //     refreshTripId(trip.id)
    //     toast.success("Viagem atualizada com sucesso!")
    //   }, 2000)

    //   setTimeout(() => {
    //     setLoading(false)
    //     // router.back()
    //     setEdit(false)
    //   }, 2500)

    //   // await timeout(2000);

    //   // router.push("/auth/login");
    // } catch (error) {
    //   throw error
    // }

  }


  return (
    <Dialog open onOpenChange={(open) => { !open && router.back() }}>
      <DialogOverlay className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40 overflow-hidden">
          {/* Header com aviso */}
          <div className="bg-gradient-to-r from-red-600/20 to-red-600/10 border-b border-white/10 px-6 py-6 flex items-start gap-4">
            <div className="mt-1">
              <AlertTriangle className="size-8 text-red-500 flex-shrink-0" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-white">Eliminar sócio</h2>
              <p className="mt-1 text-sm text-slate-300">Esta ação é permanente e não pode ser desfeita</p>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="px-6 py-6">
            <div className="rounded-[24px] bg-red-500/5 border border-red-500/20 p-4 mb-6">
              <p className="text-sm leading-6 text-slate-200">
                Tem a certeza que deseja <span className="font-semibold text-white">eliminar permanentemente</span> este sócio do sistema? Todos os registos, pagamentos e histórico serão também removidos.
              </p>
            </div>

            <div className="mb-6 p-4 rounded-[24px] bg-slate-900/50 border border-white/5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-2">Sócio a ser eliminado</p>
              <p className="text-lg font-semibold text-white">José Santos</p>
              <p className="text-sm text-slate-400 mt-1">Sócio nº 21</p>
            </div>
          </div>

          {/* Botões */}
          <div className="border-t border-white/10 bg-slate-950/50 px-6 py-4 flex gap-3 flex-col sm:flex-row">
            <Button
              variant="outline"
              className="flex-1 rounded-full border border-slate-700 bg-slate-900 text-slate-200 py-3 hover:bg-slate-800 transition-all duration-300 cursor-pointer"
              onClick={() => router.back()}
            >
              Cancelar
            </Button>
            <Button
              className="flex-1 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 cursor-pointer"
              onClick={onSubmit}
            >
              {loading ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" />
                  <span>Eliminando...</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="size-5" />
                  <span>Eliminar</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

