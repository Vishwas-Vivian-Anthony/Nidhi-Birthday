"use client"

import { useEffect, useState } from "react"
import { Heart, Sparkles, Star } from "lucide-react"

interface FloatingElement {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  type: "heart" | "sparkle" | "star"
}

export function FloatingHearts() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const newElements: FloatingElement[] = []
    for (let i = 0; i < 30; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 8,
        size: 16 + Math.random() * 24,
        type: ["heart", "sparkle", "star"][Math.floor(Math.random() * 3)] as "heart" | "sparkle" | "star",
      })
    }
    setElements(newElements)
  }, [])

  const getIcon = (type: string, size: number) => {
    switch (type) {
      case "heart":
        return <Heart size={size} className="fill-primary/30 text-primary/50" />
      case "sparkle":
        return <Sparkles size={size} className="text-accent/50" />
      case "star":
        return <Star size={size} className="fill-secondary/30 text-secondary/50" />
      default:
        return <Heart size={size} className="fill-primary/30 text-primary/50" />
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute animate-float"
          style={{
            left: `${el.x}%`,
            animationDelay: `${el.delay}s`,
            animationDuration: `${el.duration}s`,
          }}
        >
          {getIcon(el.type, el.size)}
        </div>
      ))}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) rotate(20deg) scale(1);
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-10vh) rotate(-20deg) scale(0.5);
            opacity: 0;
          }
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
