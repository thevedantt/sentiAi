import React from "react"
import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen w-screen bg-black text-[#E0E1DD] overflow-hidden">
      {/* Sidebar - Precise Fixed Width */}
      <Sidebar />
      
      {/* Platform Content Stack */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-black relative">
        {/* Ambient Page Glows */}
        <div className="absolute top-0 right-0 h-[40vh] w-[40vw] bg-accent/5 rounded-full blur-[120px] pointer-events-none opacity-50 transition-opacity" />
        <div className="absolute bottom-0 left-0 h-[30vh] w-[30vw] bg-accent/3 rounded-full blur-[100px] pointer-events-none opacity-40 transition-opacity" />
        
        {/* Global Toolbar */}
        <Header />
        
        {/* Viewport for specific page content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-thin scrollbar-thumb-accent/20 scrollbar-track-transparent">
           <div className="p-8 pb-12 w-full max-w-[1800px] mx-auto">
             {children}
           </div>
        </main>
      </div>
    </div>
  )
}
