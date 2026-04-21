"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "Downtown",
    rating: 5,
    review: "Excellent service! The electrician arrived within 30 minutes and fixed my electrical panel quickly. Very professional and reasonably priced.",
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    location: "Westside",
    rating: 5,
    review: "I had an emergency power outage at 2 AM and they were there within an hour. Saved my business from a major loss. Highly recommended!",
    avatar: "MC",
  },
  {
    name: "Emily Rodriguez",
    location: "North District",
    rating: 5,
    review: "Professional, punctual, and affordable. They rewired my entire home and it looks amazing. The team was courteous and cleaned up perfectly.",
    avatar: "ER",
  },
  {
    name: "David Thompson",
    location: "Eastside",
    rating: 5,
    review: "Best electrician service I've ever used. They installed new lighting throughout my office and the results exceeded my expectations.",
    avatar: "DT",
  },
  {
    name: "Lisa Park",
    location: "Suburbs",
    rating: 5,
    review: "Quick response, fair pricing, and excellent workmanship. They fixed multiple electrical issues in my old house. Will definitely use again!",
    avatar: "LP",
  },
  {
    name: "James Wilson",
    location: "Central City",
    rating: 5,
    review: "Outstanding emergency service. They diagnosed and fixed a complex wiring issue that two other companies couldn't solve. True experts!",
    avatar: "JW",
  },
]

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: "start",
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1024px)": { slidesToScroll: 3 }
    }
  })

  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback((emblaApi: any) => {
    setPrevBtnDisabled(!emblaApi.canScrollPrev())
    setNextBtnDisabled(!emblaApi.canScrollNext())
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    onSelect(emblaApi)
    emblaApi.on("reInit", onSelect)
    emblaApi.on("select", onSelect)
  }, [emblaApi, onSelect])

  return (
    <section id="testimonials" className="bg-background py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between md:mb-16">
          <div className="max-w-2xl text-center md:text-left">
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Testimonials
            </span>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">What Our Customers Say</span>
            </h2>
            <p className="text-muted-foreground">
              Don't just take our word for it. Here's what our satisfied customers have 
              to say about our services.
            </p>
          </div>
          
          {/* Controls */}
          <div className="mt-8 flex justify-center gap-4 md:mt-0">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
              className="h-12 w-12 rounded-full border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              disabled={nextBtnDisabled}
              className="h-12 w-12 rounded-full border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div className="embla overflow-visible" ref={emblaRef}>
          <div className="embla__container flex gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="embla__slide min-w-0 flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)]">
                <Card className="h-full border-border bg-card transition-all duration-300 hover:shadow-xl">
                  <CardContent className="flex h-full flex-col p-6">
                    {/* Quote Icon */}
                    <Quote className="mb-4 h-8 w-8 text-primary/30" />
                    
                    {/* Review */}
                    <p className="mb-6 flex-grow italic text-muted-foreground">"{testimonial.review}"</p>
                    
                    {/* Rating */}
                    <div className="mb-6 flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>
                    
                    {/* Author */}
                    <div className="flex items-center gap-3 border-t border-border pt-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-card-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

