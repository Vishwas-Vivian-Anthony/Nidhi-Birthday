"use client"

import { useEffect, useState } from "react"
import { Sparkles } from "lucide-react"

export function AgeCounter({ age = 25 }: { age?: number }) {
  const [displayAge, setDisplayAge] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    const element = document.getElementById("age-counter")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let current = 0
    const duration = 2000
    const steps = age
    const stepDuration = duration / steps

    const interval = setInterval(() => {
      current++
      setDisplayAge(current)
      if (current >= age) clearInterval(interval)
    }, stepDuration)

    return () => clearInterval(interval)
  }, [isVisible, age])

  return (
    <section id="age-counter" className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative max-w-4xl mx-auto text-center">
        <Sparkles className="w-12 h-12 text-accent mx-auto mb-6 animate-pulse" />
        
        <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8">
          Celebrating
        </h2>

        {/* Age Number */}
        <div className="relative">
          <span 
            className="text-[120px] md:text-[200px] lg:text-[280px] font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent leading-none"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {displayAge}
          </span>
          <span className="absolute -top-4 -right-4 md:-right-8 text-4xl md:text-6xl text-accent">
            ✨
          </span>
        </div>

        <h3 
          className="text-4xl md:text-5xl text-foreground mt-4"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Fabulous Years
        </h3>

        <p className="text-lg text-muted-foreground mt-6 max-w-lg mx-auto">
          And each year more beautiful than the last. {"Here's"} to many more amazing years ahead!
        </p>
      </div>
    </section>
  )
}
