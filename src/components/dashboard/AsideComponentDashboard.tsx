
"use client";

import { Sidebar, SidebarItem, SidebarItemGroup, SidebarItems } from "flowbite-react";
import { usePathname } from "next/navigation";
import { HiArrowSmRight, HiChartPie, HiInbox, HiShoppingBag, HiTable, HiUser, HiViewBoards } from "react-icons/hi";

export function AsideComponentDashboard() {

  const pathName = usePathname();

  return (
    <Sidebar aria-label="Default sidebar example" className="w-full">
      <SidebarItems>
        <SidebarItemGroup>
          <SidebarItem href="#" icon={HiChartPie}>
            Dashboard
          </SidebarItem>
          <SidebarItem href="/dashboard/blog" className={pathName === "/dashboard/blog" ? `bg-pink-500 rounded` : ""}  icon={HiViewBoards} >
            Blog
          </SidebarItem>
          <SidebarItem href="/dashboard/products" icon={HiShoppingBag} className={pathName === "/dashboard/products" ? `bg-pink-500 rounded` : ""}>
            Product
          </SidebarItem>
          <SidebarItem href="/dashboard/setting" icon={HiUser} className={pathName === "/dashboard/setting" ? `bg-pink-500 rounded` : ""}>
            Setting
          </SidebarItem>
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
}
