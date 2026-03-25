"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Heart } from "lucide-react"

interface Photo {
  id: number
  src: string
  caption: string
}

const photos: Photo[] = [
  { id: 1, src: "/images/photo-1.jpg", caption: "Beautiful memories together" },
  { id: 2, src: "/images/photo-2.jpg", caption: "Always smiling" },
  { id: 3, src: "/images/photo-3.jpg", caption: "Adventures with you" },
  { id: 4, src: "/images/photo-4.jpg", caption: "Fun times" },
  { id: 5, src: "/images/photo-5.jpg", caption: "Cherished moments" },
  { id: 6, src: "/images/photo-6.jpg", caption: "Laughter and joy" },
  { id: 7, src: "/images/photo-7.jpg", caption: "Best friend goals" },
  { id: 8, src: "/images/photo-8.jpg", caption: "Forever grateful" },
  { id: 9, src: "/images/photo-9.jpg", caption: "Making memories" },
  { id: 10, src: "/images/photo-10.jpg", caption: "You are amazing" },
]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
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
      { threshold: 0.2, rootMargin: "50px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const handlePrev = () => {
    if (!selectedPhoto) return
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id)
    const prevIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1
    setSelectedPhoto(photos[prevIndex])
  }

  const handleNext = () => {
    if (!selectedPhoto) return
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id)
    const nextIndex = currentIndex === photos.length - 1 ? 0 : currentIndex + 1
    setSelectedPhoto(photos[nextIndex])
  }

  return (
    <section className="relative py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-6xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Our Memories
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every picture tells a story of our beautiful friendship
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              ref={(el) => { itemRefs.current[index] = el }}
              data-index={index}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ${
                index % 5 === 0 ? "row-span-2" : ""
              } ${
                visibleItems.has(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Placeholder with gradient */}
              <div className={`relative w-full ${index % 5 === 0 ? "h-80 md:h-[500px]" : "h-48 md:h-64"} bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20`}>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    // Keep placeholder visible if image fails
                    e.currentTarget.style.display = 'none'
                  }}
                />
                
                {/* Placeholder text for missing images */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <Heart className="w-8 h-8 mx-auto mb-2 text-primary/50" />
                    <span className="text-sm text-muted-foreground">Photo {photo.id}</span>
                  </div>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-foreground font-medium">{photo.caption}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm text-muted-foreground">Click to view</span>
                  </div>
                </div>
              </div>

              {/* Decorative border on hover */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md">
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 p-3 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 p-3 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          <div className="max-w-4xl w-full mx-4 text-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                fill
                className="object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              {/* Placeholder for lightbox */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <Heart className="w-16 h-16 mx-auto mb-4 text-primary/50" />
                  <span className="text-xl text-muted-foreground">Photo {selectedPhoto.id}</span>
                  <p className="text-sm text-muted-foreground mt-2">Add your image to /public/images/photo-{selectedPhoto.id}.jpg</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-xl text-foreground font-medium">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}
