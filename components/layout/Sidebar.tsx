"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Search, 
  ShieldCheck, 
  Target, 
  MessageSquare, 
  Settings, 
  User,
  LogOut,
  ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Analyze", icon: Search, href: "/dashboard/analyze" },
  { name: "Intelligence", icon: ShieldCheck, href: "/dashboard/intelligence" },
  { name: "Campaigns", icon: Target, href: "/dashboard/campaigns" },
  { name: "Chat", icon: MessageSquare, href: "/dashboard/chat", badge: "2" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-72 h-full flex-shrink-0 bg-[#070D14] border-r border-[#00C9A7]/10 flex flex-col p-4 shadow-xl shadow-black/40 overflow-hidden relative z-50">
      {/* Brand Identity */}
      <div className="flex items-center space-x-3 px-3 py-6">
        <div className="h-10 w-10 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30 shadow-[0_0_15px_rgba(0,201,167,0.2)]">
          <ShieldCheck className="h-6 w-6 text-accent" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tighter text-foreground uppercase">SentinelAI</h1>
          <p className="text-[10px] text-accent font-bold tracking-[0.2em] -mt-1 uppercase opacity-80">Fusion v2.0</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-8 space-y-2">
        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-muted-foreground/60 px-3 mb-4">Core Interface</p>
        
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
          
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group cursor-pointer",
                  isActive 
                    ? "bg-accent/10 border border-accent/20" 
                    : "hover:bg-white/5 border border-transparent"
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "p-2 rounded-lg transition-colors",
                    isActive ? "text-accent bg-accent/10 shadow-[0_0_10px_rgba(0,201,167,0.1)]" : "text-muted-foreground group-hover:text-foreground"
                  )}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className={cn(
                    "font-bold text-sm tracking-tight transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}>
                    {item.name}
                  </span>
                </div>
                
                {item.badge && (
                  <Badge className="bg-accent text-accent-foreground text-[10px] h-5 min-w-5 flex items-center justify-center rounded-full p-0">
                    {item.badge}
                  </Badge>
                )}
                
                {isActive && (
                  <div className="h-4 w-1 bg-accent rounded-full absolute -left-0 opacity-80" />
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="h-px bg-[#00C9A7]/10 w-full" />
        
        {/* User Card */}
        <div className="bg-[#0D1B2A]/40 rounded-xl p-3 border border-white/5 group transition-all hover:bg-[#0D1B2A]/60">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-accent to-primary flex items-center justify-center border border-white/10 shadow-lg">
              <span className="text-accent-foreground font-black text-xs">VA</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-foreground truncate">Analyst 042</h4>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest leading-none mt-1">L3 Security</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
