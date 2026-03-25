"use client"

import { useEffect, useState } from "react"
import { Confetti } from "@/components/confetti"
import { FloatingHearts } from "@/components/floating-hearts"
import { HeroSection } from "@/components/hero-section"
import { PhotoCarousel } from "@/components/photo-carousel"
import { PhotoGallery } from "@/components/photo-gallery"
import { WishesSection } from "@/components/wishes-section"
import { AgeCounter } from "@/components/age-counter"
import { FinalMessage } from "@/components/final-message"
import { Volume2, VolumeX, Heart } from "lucide-react"

export default function BirthdayPage() {
  const [showConfetti, setShowConfetti] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  // You can customize these values
  const birthdayPersonName = "Nidhi" // Change this to your friend's name
  const birthdayAge = 25 // Change this to their age

  useEffect(() => {
    // Create audio element for background music (optional)
    const bgMusic = new Audio()
    // You can add a music file to public/music/birthday.mp3
    bgMusic.src = "/music/birthday.mp3"
    bgMusic.loop = true
    bgMusic.volume = 0.3
    setAudio(bgMusic)

    // Stop confetti after 10 seconds
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false)
    }, 10000)

    return () => {
      clearTimeout(confettiTimer)
      bgMusic.pause()
    }
  }, [])

  const toggleMusic = () => {
    if (!audio) return

    if (isMuted) {
      audio.play().catch(() => {
        // Autoplay was prevented
        console.log("Music autoplay prevented")
      })
    } else {
      audio.pause()
    }
    setIsMuted(!isMuted)
  }

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 8000)
  }

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background effects */}
      <FloatingHearts />
      {showConfetti && <Confetti />}

      {/* Fixed controls */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* Music toggle */}
        <button
          onClick={toggleMusic}
          className="p-4 rounded-full bg-card border border-border hover:border-primary/50 shadow-lg hover:shadow-primary/20 transition-all"
          aria-label={isMuted ? "Play music" : "Mute music"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Volume2 className="w-5 h-5 text-primary" />
          )}
        </button>

        {/* Confetti trigger */}
        <button
          onClick={triggerConfetti}
          className="p-4 rounded-full bg-card border border-border hover:border-primary/50 shadow-lg hover:shadow-primary/20 transition-all group"
          aria-label="Trigger confetti"
        >
          <Heart className="w-5 h-5 text-primary group-hover:scale-125 transition-transform" />
        </button>
      </div>

      {/* Hero Section */}
      <HeroSection name={birthdayPersonName} />

      {/* Infinite scrolling photo carousel */}
      <PhotoCarousel />

      {/* Age Counter Animation */}
      <AgeCounter age={birthdayAge} />

      {/* Photo Gallery */}
      <PhotoGallery />

      {/* Birthday Wishes */}
      <WishesSection />

      {/* Final Message */}
      <FinalMessage name={birthdayPersonName} />

      {/* Footer */}
      <footer className="relative py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Made with <Heart className="w-4 h-4 inline text-primary fill-primary" /> for {birthdayPersonName}
        </p>
      </footer>
    </main>
  )
}
