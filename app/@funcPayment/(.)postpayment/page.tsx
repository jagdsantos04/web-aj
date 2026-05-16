'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { BadgeEuro, CircleAlert, LoaderCircle, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { cn } from "@/lib/utils"
import MonthPicker from "@/components/myComponents/calendar";


type FormValues = {
  amount: number;
  date: string;
  description?: string;
};

export default function Home() {

  const router = useRouter()


  const { register, handleSubmit, control, watch, trigger, getValues, setError, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      amount: 0,
      date: "",
      description: ""
    }
  });

  const [loading, setLoading] = useState<boolean>(false)

  const onSubmit = async (data: FormValues) => {
    setLoading(true)
    // TODO: Implement payment creation logic
    console.log('Payment data:', data)
    setTimeout(() => {
      setLoading(false)
      router.back()
    }, 2500)
  }

  //   // await timeout(2000);

  //   // router.push("/auth/login");
  // } catch (error) {
  //   throw error
  // }




  return (
    <Dialog open onOpenChange={(open) => { !open && router }}>
      <DialogContent
        className="h-[calc(100vh-2rem)] w-full bg-slate-950 border border-white/10"
      >
        <DialogHeader className="space-y-0 border-white/10">
          <div className="flex items-center gap-3 ">
            <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-2.5 border border-sky-500/30">
              <UserPlus className="size-6 text-sky-400" />
            </div>
            <div>
              <DialogTitle className="text-2xl text-white">Novo pagamento</DialogTitle>
              <DialogDescription className="text-slate-400 mt-1">
                Registe um novo pagamento para o sócio
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="space-y-6">
          <div className="h-full rounded-[28px] bg-gradient-to-br from-slate-900/95 to-slate-950/95 p-5 border border-white/10 shadow-lg shadow-slate-950/50">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-400/80 font-semibold">Informações do Pagamento</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">Preencha os dados necessários para registar o pagamento.</p>
            </div>
            <MonthPicker staticCalendar={false} />
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="my-2">

              <div className="mt-3">
                <Field data-invalid={!!errors.date}>
                  <FieldLabel className="text-white font-semibold text-sm mb-2.5">Data de pagamento</FieldLabel>
                  <div className="relative">
                    <Input
                      {...register("date", { required: "Data é obrigatória" })}
                      type="date"
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300"
                    />
                    {errors.date && (
                      <CircleAlert className="size-5 absolute top-1/2 -translate-y-1/2 right-3 text-red-500" />
                    )}
                  </div>
                  {errors.date && (
                    <FieldDescription className="text-red-400 text-xs mt-2">
                      {errors.date.message}
                    </FieldDescription>
                  )}
                </Field>
              </div>

              <div className="grid gap-3 pt-4 mt-4 border-t border-white/10">
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white py-3 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 cursor-pointer"
                >
                  <span className="font-semibold">Registar pagamento</span>
                  {loading && <LoaderCircle className="size-4 animate-spin" />}
                </Button>
                <Button
                  className="w-full bg-slate-900/50 text-slate-200 py-3 rounded-2xl border border-slate-700 hover:bg-slate-800/50 transition-all duration-300 cursor-pointer"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog >
  );
}

