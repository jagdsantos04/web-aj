import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";




export default function Home() {
  return (<Sheet>
    <SheetTrigger asChild>
      <button className="btn">Title

      </button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Title</SheetTitle>
        <SheetDescription>
          Description
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  );
}
