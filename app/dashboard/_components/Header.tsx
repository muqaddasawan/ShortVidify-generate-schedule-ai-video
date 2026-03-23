import { UserButton } from "@clerk/nextjs";

export function Header() {
  return (
    <div className="p-5 shadow-sm bg-white flex justify-end items-center border-b">
      <UserButton />
    </div>
  )
}
