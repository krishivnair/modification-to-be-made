
"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { PieChart, Layers, FileText, LogOut, User } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  useSidebar, // Import this hook to check mobile state if needed
} from "@/components/ui/sidebar";

// Navigation Config
const navMain = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: PieChart,
    color: "text-[#26baff]",
    activeBg: "bg-[#26baff]/10",
    hoverColor: "group-hover:text-[#26baff]",
  },
  {
    title: "Domains",
    url: "/dashboard#domains",
    icon: Layers,
    color: "text-[#54a870]",
    activeBg: "bg-[#54a870]/10",
    hoverColor: "group-hover:text-[#54a870]",
  },
  {
    title: "My Application",
    url: "/dashboard#status",
    icon: FileText,
    color: "text-[#26baff]",
    activeBg: "bg-[#26baff]/10",
    hoverColor: "group-hover:text-[#26baff]",
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { isMobile } = useSidebar(); // Hook to detect mobile state

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="!border-r-0 !bg-black text-white border-zinc-800"
    >
      {/* HEADER */}
      <SidebarHeader className="pb-8 pt-10 !bg-black">
        <SidebarMenu>
          <SidebarMenuItem>
            <a
              href="/dashboard"
              className="flex flex-col items-center justify-center w-full group cursor-pointer"
            >
              {/* LOGO */}
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-[#26baff] blur-[35px] opacity-20 rounded-full scale-90 group-hover:opacity-30 transition-opacity duration-500"></div>
                <img
                  src="/srmkzilla_logo_white.svg"
                  alt="SRMKZILLA"
                  className="relative h-20 w-auto object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(38,186,255,0.5)]"
                />
              </div>

              {/* TAGLINE */}
              <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-600 group-hover:text-zinc-400 transition-colors uppercase">
                moz<span className="text-[#f0634d] font-bold">://</span>a
              </span>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* MENU */}
      <SidebarContent className="!bg-black px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 px-2 text-center">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {navMain.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={`
                        h-12 transition-all duration-300 rounded-xl px-4 group
                        ${
                          isActive
                            ? `${item.activeBg} ${item.color} font-bold shadow-[0_0_20px_rgba(0,0,0,0.5)]`
                            : "text-zinc-500 hover:bg-zinc-900 hover:text-white"
                        }
                      `}
                    >
                      <a href={item.url} className="flex items-center gap-3">
                        <item.icon
                          className={`h-5 w-5 transition-colors ${isActive ? item.color : `text-zinc-600 ${item.hoverColor}`}`}
                        />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter className="p-4 !bg-black">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/30 border border-zinc-800/50 hover:border-[#f0634d]/30 hover:bg-[#f0634d]/5 transition-all cursor-pointer group">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-[#26baff] to-[#f0634d] p-[2px]">
            <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
              <span className="text-xs font-bold text-white">CN</span>
            </div>
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-bold text-white group-hover:text-[#f0634d] transition-colors">
              Candidate
            </span>
            <span className="truncate text-[10px] text-zinc-500">
              View Profile
            </span>
          </div>
          <LogOut className="size-4 text-zinc-500 group-hover:text-[#f0634d] transition-colors" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
