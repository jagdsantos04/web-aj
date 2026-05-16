'use client'
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Header() {

  const router = useRouter()

  const postPatern = () => {
    router.push("/post")
  }

  return (
    <div className="flex items-center justify-between mx-6 mt-4">
      <h1 className="font-bold text-3xl">Sócios</h1>
      <Button className="cursor-pointer" onClick={postPatern}>+ Novo Sócio</Button>
    </div>
  );
}
