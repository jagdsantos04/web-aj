'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CircleAlert, LoaderCircle, UserPen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { cn } from "@/lib/utils"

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
      name: "José Santos",
      email: "jagdsantos042gmail.com",
      phone: "966330225",
      numberPatern: "21"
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
    <Sheet open onOpenChange={(open) => { !open && router.back() }}>
      <SheetContent
        side={"right"}
        className="w-full bg-slate-950 border-l border-white/10"
      >
        <SheetHeader className="space-y-0 pb-6 mb-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-2.5 border border-sky-500/30">
              <UserPen className="size-6 text-sky-400" />
            </div>
            <div>
              <SheetTitle className="text-2xl text-white">Atualizar sócio</SheetTitle>
              <SheetDescription className="text-slate-400 mt-1">
                Atualize as informações do membro na associação
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>
        <div className="no-scrollbar overflow-y-auto px-2 pb-6 h-[calc(100vh-120px)]">
          <div className="space-y-6">
            <div className="rounded-[28px] bg-gradient-to-br from-slate-900/95 to-slate-950/95 p-6 border border-white/10 shadow-lg shadow-slate-950/50">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-[0.35em] text-sky-400/80 font-semibold">Informações Pessoais</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">Preencha os dados necessários para atualizar o registo do sócio.</p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6">

                <div className="grid gap-5">
                  <Field data-invalid={!!errors.name}>
                    <FieldLabel className="text-white font-semibold text-sm mb-2.5">Nome</FieldLabel>
                    <div className="relative">
                      <Input
                        {...register("name", { required: "Nome é obrigatório" })}
                        placeholder="Digite o nome completo"
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300"
                      />
                      {errors.name && (
                        <CircleAlert className="size-5 absolute top-1/2 -translate-y-1/2 right-3 text-red-500" />
                      )}
                    </div>
                    {errors.name && (
                      <FieldDescription className="text-red-400 text-xs mt-2">
                        {errors.name.message}
                      </FieldDescription>
                    )}
                  </Field>

                  <Field data-invalid={!!errors.email}>
                    <FieldLabel className="text-white font-semibold text-sm mb-2.5">Email</FieldLabel>
                    <div className="relative">
                      <Input
                        {...register("email")}
                        placeholder="exemplo@email.com"
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300"
                      />
                    </div>
                  </Field>

                  <div className="grid grid-cols-1 gap-5">
                    <Field data-invalid={!!errors.phone}>
                      <FieldLabel className="text-white font-semibold text-sm mb-2.5">Telefone</FieldLabel>
                      <div className="relative">
                        <Input
                          {...register("phone")}
                          placeholder="+351 123 456 789"
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300"
                        />
                      </div>
                    </Field>

                    <Field data-invalid={!!errors.numberPatern}>
                      <FieldLabel className="text-white font-semibold text-sm mb-2.5">Número de Sócio</FieldLabel>
                      <div className="relative">
                        <Input
                          {...register("numberPatern")}
                          placeholder="Ex: 00123"
                          className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300"
                        />
                      </div>
                    </Field>
                  </div>
                </div>

                <div className="grid gap-3 pt-4 border-t border-white/10">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white py-3 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 cursor-pointer"
                  >
                    <span className="font-semibold">Criar sócio</span>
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
        </div>
      </SheetContent>
    </Sheet>
  );
}

