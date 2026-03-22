import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, Zap, Search, Activity, Lock, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex-grow flex flex-col pt-20">
      <div className="flex flex-col items-center justify-center flex-grow space-y-24 pb-24">
        {/* Hero Section */}
      <section className="w-full grid lg:grid-cols-2 gap-16 items-center pt-8">
        <div className="flex flex-col space-y-10 animate-in fade-in slide-in-from-left-12 duration-1000">
          <div className="space-y-6">
            <Badge variant="outline" className="cyber-border text-accent px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase bg-accent/5">
              Secure Intelligence v2.0
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[0.95] lg:max-w-[1.1em]">
              Unified Cyber <span className="text-accent relative inline-block">
                Threat Intelligence
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-accent/20 rounded-full"></span>
              </span> Platform
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed font-light">
              Detect, analyze, and respond to threats using <span className="text-foreground font-medium italic">multi-modal AI</span>. SentinelAI Fusion brings deep visibility to your security stack.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-5">
            <Button size="lg" className="rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 accent-glow px-10 py-7 text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-accent/20">
              Analyze Threat
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl cyber-border hover:bg-accent/5 px-10 py-7 text-lg font-bold transition-all hover:scale-105 active:scale-95">
              View Dashboard
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-10 border-t border-border/30">
            {[
              { label: "Active Nodes", value: "12,840", icon: Activity },
              { label: "Threats Blocked", value: "99.9%", icon: Lock },
              { label: "Global Coverage", value: "84 Markets", icon: Globe },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center text-accent">
                  <stat.icon className="h-4 w-4 mr-2" />
                  <span className="text-2xl font-black tracking-tighter">{stat.value}</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black leading-none">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual Block */}
        <div className="relative animate-in fade-in slide-in-from-right-12 duration-1000 delay-200">
          <div className="absolute -inset-10 bg-accent/10 rounded-[3rem] blur-[120px] -z-10 animate-pulse"></div>
          <Card className="card-glass rounded-[2rem] overflow-hidden border-border/20 cyber-border shadow-2xl relative">
            {/* Header / Controls */}
            <div className="h-12 border-b border-border/20 bg-card/80 backdrop-blur-sm flex items-center px-6 space-x-3">
              <div className="flex space-x-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60 transition-colors hover:bg-destructive" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/40 transition-colors hover:bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-accent/40 transition-colors hover:bg-accent/60" />
              </div>
              <div className="flex-1" />
              <div className="flex items-center px-3 py-1 bg-background/50 rounded-lg border border-border/20">
                <Search className="h-3 w-3 text-muted-foreground mr-2" />
                <div className="h-2 w-24 rounded bg-muted-foreground/20" />
              </div>
            </div>
            
            <CardContent className="p-0">
               <div className="aspect-[16/11] bg-[linear-gradient(rgba(0,201,167,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,201,167,0.03)_1px,transparent_1px)] bg-[size:40px_40px] relative overflow-hidden flex items-center justify-center p-12">
                  
                  {/* Dashboard Preview Elements */}
                  <div className="w-full h-full flex flex-col space-y-8">
                    {/* Top Stats */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="h-24 rounded-2xl bg-card border border-border/50 p-4 space-y-3 cyber-border">
                        <div className="flex justify-between items-center">
                          <div className="h-3 w-16 bg-muted-foreground/20 rounded" />
                          <div className="h-4 w-4 rounded-full bg-accent/20" />
                        </div>
                        <div className="h-6 w-24 bg-accent/10 rounded" />
                      </div>
                      <div className="h-24 rounded-2xl bg-card border border-border/50 p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="h-3 w-20 bg-muted-foreground/20 rounded" />
                          <div className="h-4 w-4 rounded-full bg-destructive/20" />
                        </div>
                        <div className="h-6 w-16 bg-destructive/10 rounded" />
                      </div>
                    </div>
                    
                    {/* Graph Mockup */}
                    <div className="flex-1 rounded-2xl bg-background/40 border border-border/50 p-6 flex flex-col justify-between relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-accent/40 transition-all duration-300 animate-scan" />
                       <div className="space-y-1">
                          <div className="h-4 w-32 bg-foreground/10 rounded" />
                          <div className="h-2 w-20 bg-muted-foreground/10 rounded" />
                       </div>
                       
                       {/* Waveform Mockup */}
                       <div className="flex items-end space-x-1.5 h-24 mb-4">
                          {[40, 70, 45, 90, 65, 80, 50, 60, 95, 40, 55, 75, 85, 50, 60, 70, 45, 90, 60, 40].map((h, i) => (
                            <div 
                              key={i} 
                              className="w-full bg-accent/20 rounded-t-sm transition-all duration-1000 hover:bg-accent/40"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                       </div>
                    </div>
                  </div>
                  
                  {/* Floating AI Status */}
                  <div className="absolute top-8 right-8 animate-bounce transition-all duration-[3000ms]">
                    <div className="bg-accent text-accent-foreground px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase flex items-center space-x-2 accent-glow">
                      <Zap className="h-3 w-3 fill-current" />
                      <span>AI Model: Active</span>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
          
          {/* Secondary Floating Card */}
          <div className="absolute -bottom-8 -left-8 animate-in fade-in zoom-in duration-1000 delay-500">
            <Card className="card-glass border-destructive/20 rounded-2xl p-5 shadow-2xl w-60">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">Critical Breach</h4>
                  <p className="text-[10px] text-muted-foreground font-medium">Node: UA-04 (Kiev)</p>
                </div>
              </div>
              <div className="h-2 w-full bg-destructive/10 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-destructive animate-pulse" />
              </div>
            </Card>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
