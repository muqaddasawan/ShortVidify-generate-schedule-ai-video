"use client";

import { Button } from "@/components/ui/button";
import { LayoutGrid, Video, FileText, CreditCard, Settings, UserCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SideNav() {
  const pathname = usePathname();

  const menuList = [
    {
      id: 1,
      name: "Series",
      icon: LayoutGrid,
      path: "/dashboard"
    },
    {
      id: 2,
      name: "Videos",
      icon: Video,
      path: "/dashboard/videos"
    },
    {
      id: 3,
      name: "Guides",
      icon: FileText,
      path: "/dashboard/guides"
    },
    {
      id: 4,
      name: "Billing",
      icon: CreditCard,
      path: "/dashboard/billing"
    },
    {
      id: 5,
      name: "Settings",
      icon: Settings,
      path: "/dashboard/settings"
    }
  ];

  return (
    <div className="w-full md:w-64 h-screen shadow-md bg-white flex flex-col justify-between">
      <div>
        <div className="p-5 flex items-center gap-3 border-b">
          <Image src="/logo.jpg" alt="Logo" width={40} height={40} className="rounded-md" />
          <h2 className="font-bold text-xl">ShortVidify</h2>
        </div>
        
        <div className="p-5">
          <Link href="/dashboard/create-series">
            <Button className="w-full mb-6 font-semibold" size="lg">
              + Create New Series
            </Button>
          </Link>

          <div className="space-y-2">
            {menuList.map((menu) => (
              <Link href={menu.path} key={menu.id}>
                <div 
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-primary hover:text-white transition-all
                  ${pathname === menu.path ? 'bg-primary text-white' : 'text-gray-600'}
                  `}
                >
                  <menu.icon className="w-6 h-6" />
                  <h2 className="text-lg font-medium">{menu.name}</h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-5 border-t">
        <div className="flex flex-col gap-2">
          <Link href="/dashboard/upgrade">
            <div className="flex items-center gap-3 p-3 text-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 transition-all">
              <CreditCard className="w-6 h-6" />
              <h2 className="text-lg font-medium">Upgrade</h2>
            </div>
          </Link>
          <Link href="/dashboard/settings/profile">
            <div className="flex items-center gap-3 p-3 text-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 transition-all">
              <UserCircle className="w-6 h-6" />
              <h2 className="text-lg font-medium">Profile Setting</h2>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
