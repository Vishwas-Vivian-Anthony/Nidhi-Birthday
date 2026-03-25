"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Heart, Sparkles, Gift, Cake, Music } from "lucide-react"

const wishes = [
  {
    icon: Star,
    title: "May Your Dreams Come True",
    message: "Every wish you make today, may it become a beautiful reality. You deserve all the happiness in the world.",
  },
  {
    icon: Heart,
    title: "Forever Grateful",
    message: "Thank you for being the most incredible friend. Your kindness, laughter, and love light up my life every single day.",
  },
  {
    icon: Sparkles,
    title: "Shine Bright",
    message: "You have a light within you that inspires everyone around you. Never stop being your amazing self.",
  },
  {
    icon: Gift,
    title: "Blessed to Know You",
    message: "Having you as a best friend is the greatest gift. Here's to many more years of adventures together!",
  },
  {
    icon: Cake,
    title: "Celebrate You",
    message: "Today is all about celebrating the wonderful person you are. Enjoy every moment of your special day!",
  },
  {
    icon: Music,
    title: "Dance Through Life",
    message: "May your year ahead be filled with laughter, love, and countless reasons to dance with joy.",
  },
]

export function WishesSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"))
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-24 px-4 md:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-6xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Birthday Wishes
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From my heart to yours, with all the love in the world
          </p>
        </div>

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishes.map((wish, index) => (
            <div
              key={index}
              ref={(el) => { itemRefs.current[index] = el }}
              data-index={index}
              className={`group relative p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-700 ${
                visibleItems.has(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <wish.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">{wish.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{wish.message}</p>

                {/* Decorative heart */}
                <Heart className="absolute top-6 right-6 w-5 h-5 text-primary/20 group-hover:text-primary/50 group-hover:scale-125 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
