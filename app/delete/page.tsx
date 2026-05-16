
'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CircleAlert, LoaderCircle } from "lucide-react";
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
      <DialogOverlay className="fixed inset-0 bg-black/50" />
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4">Deletar Sócio</h2>
          <p className="mb-4">Tem certeza que deseja deletar este sócio? Esta ação não pode ser desfeita.</p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => router.back()}>Cancelar</Button>
            <Button variant="destructive" onClick={onSubmit}>
              {loading ? <LoaderCircle className="animate-spin" /> : "Deletar"}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

