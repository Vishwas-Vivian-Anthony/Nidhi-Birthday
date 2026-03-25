"use client"

import { useEffect, useState } from "react"
import { Heart, Sparkles } from "lucide-react"

export function FinalMessage({ name = "Bestie" }: { name?: string }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    const element = document.getElementById("final-message")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="final-message" className="relative py-32 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-background to-background" />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-primary/10 to-transparent" />

      <div className={`relative max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
        {/* Decorative hearts */}
        <div className="flex justify-center gap-4 mb-8">
          {[...Array(5)].map((_, i) => (
            <Heart
              key={i}
              className="w-6 h-6 text-primary fill-primary animate-pulse"
              style={{ animationDelay: `${i * 200}ms` }}
            />
          ))}
        </div>

        <Sparkles className="w-16 h-16 text-accent mx-auto mb-8 animate-spin-slow" />

        <h2
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-8"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Happy Birthday
          <span className="block mt-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            {name}
          </span>
        </h2>

        <div className="max-w-2xl mx-auto space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
          <p>
            You are not just a friend, you are family. Your presence in my life is a blessing I cherish every single day.
          </p>
          <p>
            May this year bring you endless joy, love, and all the beautiful things you deserve.
          </p>
          <p className="text-foreground font-medium">
            {"Here's"} to another year of making incredible memories together!
          </p>
        </div>

        {/* Signature */}
        <div className="mt-16 space-y-4">
          <p className="text-xl text-muted-foreground">With all my love,</p>
          <p
            className="text-3xl md:text-4xl text-primary"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Your's Vishwas ❤️
          </p>
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center items-center gap-4 mt-16">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
          <Heart className="w-8 h-8 text-primary fill-primary" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  )
}
