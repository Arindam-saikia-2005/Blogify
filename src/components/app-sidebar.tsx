"use client";

import * as React from "react";
import { IoMdAdd } from "react-icons/io";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useSession } from "next-auth/react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data } = useSession();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <p className="text-lg font-bold">Menu</p>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <div className="bg-white flex items-center rounded-md px-4 py-1 space-x-2 justify-center">
          <IoMdAdd className="text-black" size={25} />
          <span className="text-[#101828] text-lg font-bold">New Post</span>
        </div>
      </SidebarContent>
      <SidebarFooter>
        {data?.user ? (
          <NavUser user={{ name: data.user.name ?? "", email: data.user.email ?? "" }} />
        ) : null}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}


