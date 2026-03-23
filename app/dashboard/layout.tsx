import { SideNav } from "./_components/SideNav";
import { Header } from "./_components/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:block fixed w-64 h-full">
        <SideNav />
      </div>
      <div className="md:ml-64 w-full flex flex-col">
        <Header />
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
