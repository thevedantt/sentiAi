"use client"

import React from "react"
import { Search, Bell, Filter, HelpCircle, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  return (
    <header className="h-20 w-full flex items-center justify-between px-8 bg-[#0D1B2A]/20 backdrop-blur-sm border-b border-[#00C9A7]/5">
      <div className="flex flex-col">
        <h2 className="text-2xl font-black tracking-tight text-foreground leading-none mb-1">Good Evening, <span className="text-accent underline decoration-accent/10 underline-offset-4">Analyst</span></h2>
        <div className="flex items-center space-x-2">
           <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
           <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">Real-time threat monitoring <span className="text-accent/60 italic lowercase font-normal italic">ongoing...</span></p>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="hidden md:flex items-center relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
          <Input 
             className="w-full md:w-80 bg-[#070D14] border-white/5 focus:border-accent/40 rounded-xl pl-10 text-xs font-bold transition-all focus:ring-accent/20 placeholder:text-muted-foreground/40" 
             placeholder="Search resources, threats, or nodes..."
          />
          <div className="absolute right-3 flex items-center space-x-1 opacity-40 group-focus-within:opacity-100 transition-opacity">
            <kbd className="text-[8px] bg-accent/20 text-accent font-black px-1.5 py-0.5 rounded border border-accent/30 uppercase tracking-tighter">Ctrl</kbd>
            <kbd className="text-[8px] bg-accent/20 text-accent font-black px-1.5 py-0.5 rounded border border-accent/30 uppercase tracking-tighter">K</kbd>
          </div>
        </div>

        <div className="flex items-center space-x-2 border-l border-white/5 pl-6 h-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-xl relative">
                <Bell className="h-5 w-5" />
                <Badge className="bg-destructive text-destructive-foreground text-[8px] h-4 min-w-4 flex items-center justify-center rounded-full p-0 absolute -top-1 -right-1 border-2 border-[#1B263B]">
                  4
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-[#1B263B] border-[#00C9A7]/20 rounded-2xl p-2 shadow-2xl">
               <div className="p-3 border-b border-white/5 mb-2">
                 <h4 className="text-xs font-black uppercase tracking-widest text-accent">Notifications</h4>
               </div>
               <DropdownMenuItem className="p-3 rounded-xl focus:bg-accent/10 cursor-pointer border border-transparent focus:border-accent/10">
                  <div className="flex space-x-3">
                    <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <Filter className="h-4 w-4 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-foreground leading-none">Security Alert: Phishing</p>
                      <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1 italic">Detected suspicious email activity in campaign.</p>
                    </div>
                  </div>
               </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-xl">
             <HelpCircle className="h-5 w-5" />
          </Button>

          <div className="mx-2 h-4 w-px bg-white/5" />

          <Button variant="ghost" className="p-0 h-10 w-10 rounded-full border border-accent-glow shadow-xl shadow-accent/5 overflow-hidden transition-all hover:scale-105 active:scale-95 group">
             <div className="h-full w-full bg-accent/20 flex items-center justify-center text-accent font-black group-hover:bg-accent/30">
               <span className="text-xs">A4</span>
             </div>
          </Button>
        </div>
      </div>
    </header>
  )
}
