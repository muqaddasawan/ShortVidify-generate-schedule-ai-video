import { UserButton } from "@clerk/nextjs";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { SideNav } from "./SideNav";

export function Header() {
  return (
    <div className="p-5 shadow-sm bg-white flex justify-between md:justify-end items-center border-b">
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger className="p-2 hover:bg-slate-100 rounded-md transition-colors">
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="left" className="p-0 border-r w-[280px] sm:w-[350px] bg-white">
            <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
            <SheetDescription className="sr-only">Menu items for the dashboard</SheetDescription>
            <SideNav />
          </SheetContent>
        </Sheet>
      </div>
      <UserButton />
    </div>
  )
}
