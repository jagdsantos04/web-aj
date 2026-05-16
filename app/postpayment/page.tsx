'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CircleAlert, LoaderCircle, UserPlus } from "lucide-react";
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
    <>
    </>
  );
}

