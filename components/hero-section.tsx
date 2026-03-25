"use client"

import { useEffect, useState } from "react"
import { Cake, PartyPopper, Gift } from "lucide-react"

export function HeroSection({ name = "Bestie" }: { name?: string }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background animate-gradient" />
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse delay-500" />

      <div className={`relative z-20 text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Icons Row */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <PartyPopper className="w-10 h-10 text-secondary animate-bounce" style={{ animationDelay: "0s" }} />
          <Cake className="w-12 h-12 text-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
          <Gift className="w-10 h-10 text-accent animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>

        {/* Main Text */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-bold text-foreground mb-4 tracking-tight">
          <span className="block text-2xl md:text-3xl lg:text-4xl text-muted-foreground mb-2 font-normal">
            Happy Birthday
          </span>
          <span 
            className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {name}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mt-8 leading-relaxed">
          {"Today we celebrate the most amazing, beautiful, and wonderful person. You make every moment brighter just by being you."}
        </p>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-scroll" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">Scroll to explore</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
        @keyframes scroll {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(6px); opacity: 0.5; }
        }
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
      `}</style>
    </section>
  )
}
