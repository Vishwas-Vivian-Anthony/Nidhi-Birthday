"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

const photos = [
  { id: 1, src: "/images/photo-1.jpg" },
  { id: 2, src: "/images/photo-2.jpg" },
  { id: 3, src: "/images/photo-3.jpg" },
  { id: 4, src: "/images/photo-4.jpg" },
  { id: 5, src: "/images/photo-5.jpg" },
  { id: 6, src: "/images/photo-6.jpg" },
  { id: 7, src: "/images/photo-7.jpg" },
  { id: 8, src: "/images/photo-8.jpg" },
  { id: 9, src: "/images/photo-9.jpg" },
  { id: 10, src: "/images/photo-10.jpg" },
]

export function PhotoCarousel() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev + 1)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Duplicate photos for seamless loop
  const duplicatedPhotos = [...photos, ...photos, ...photos]

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Top row - moves left */}
      <div className="relative mb-6">
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(-${offset % (photos.length * 280)}px)`,
          }}
        >
          {duplicatedPhotos.map((photo, index) => (
            <div
              key={`top-${index}`}
              className="relative flex-shrink-0 w-64 h-80 rounded-2xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                <Image
                  src={photo.src}
                  alt={`Memory ${photo.id}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Heart className="w-8 h-8 mx-auto mb-2 text-primary/50" />
                    <span className="text-sm text-muted-foreground">Photo {photo.id}</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row - moves right */}
      <div className="relative">
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(-${(photos.length * 280 * 2) - (offset % (photos.length * 280))}px)`,
          }}
        >
          {duplicatedPhotos.reverse().map((photo, index) => (
            <div
              key={`bottom-${index}`}
              className="relative flex-shrink-0 w-64 h-80 rounded-2xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-accent/20 to-primary/20">
                <Image
                  src={photo.src}
                  alt={`Memory ${photo.id}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Heart className="w-8 h-8 mx-auto mb-2 text-secondary/50" />
                    <span className="text-sm text-muted-foreground">Photo {photo.id}</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
