"use client";

import { AppSidebar } from "@/components/dashboard/app-sidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Preloader } from "@/components/ui/preloader";
import { Footer } from "@/components/dashboard/footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* 1. Preloader */}
      <Preloader />

      {/* 2. Main Sidebar Provider */}
      <SidebarProvider defaultOpen={true}>
        {/* THE SIDEBAR */}
        <AppSidebar />

        {/* THE MAIN CONTENT AREA */}
        <SidebarInset className="bg-black overflow-hidden flex flex-col min-h-screen">
          {/* === MOBILE-ONLY STICKY HEADER === */}
          {/* REVERTED: Now uses clean text branding instead of GIF */}
          <header className="flex h-16 items-center gap-4 border-b border-zinc-800 bg-black/80 backdrop-blur-lg px-4 sticky top-0 z-50 md:hidden">
            {/* Hamburger Button */}
            <SidebarTrigger className="text-white hover:bg-zinc-800" />

            {/* TEXT BRANDING */}
            <div className="flex items-center gap-2 text-sm tracking-wide">
              <span className="font-black text-white">SRMKZILLA</span>
              <span className="text-zinc-600">/</span>
              <span className="font-bold text-zinc-400">DASHBOARD</span>
            </div>
          </header>

          {/* MAIN SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto bg-black">
            <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-[1400px] py-0 md:py-10">
              {children}
            </div>

            {/* FOOTER */}
            <Footer />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}