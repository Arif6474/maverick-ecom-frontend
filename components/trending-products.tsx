"use client"

import { products } from "@/lib/products"
import { ProductCard } from "./product-card"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"

export function TrendingProducts() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)
    const [isTransitioning, setIsTransitioning] = useState(true)
    const containerRef = useRef<HTMLDivElement>(null)

    // Get trending products (products with discounts)
    const trending = products.filter(p => p.originalPrice && p.originalPrice > p.price)

    // Duplicate products for infinite loop effect
    const infiniteProducts = [...trending, ...trending, ...trending]

    // Calculate how many items to show based on screen size
    const [itemsPerView, setItemsPerView] = useState(4)

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setItemsPerView(1)
            } else if (window.innerWidth < 1024) {
                setItemsPerView(2)
            } else {
                setItemsPerView(4)
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Start from the middle set of products
    useEffect(() => {
        setCurrentIndex(trending.length)
    }, [trending.length])

    // Auto-slide functionality
    useEffect(() => {
        if (!isAutoPlaying) return

        const interval = setInterval(() => {
            setCurrentIndex((prev) => prev + 1)
        }, 2500) // Change slide every 3.5 seconds

        return () => clearInterval(interval)
    }, [isAutoPlaying])

    // Handle infinite loop reset
    useEffect(() => {
        // When we reach the end of the second set, reset to the beginning of the middle set
        if (currentIndex >= trending.length * 2) {
            setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(trending.length)
                setTimeout(() => {
                    setIsTransitioning(true)
                }, 50)
            }, 500) // Wait for transition to complete
        }
        // When we go before the first set, reset to the end of the middle set
        else if (currentIndex < trending.length) {
            setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(trending.length + (currentIndex % trending.length))
                setTimeout(() => {
                    setIsTransitioning(true)
                }, 50)
            }, 500)
        }
    }, [currentIndex, trending.length])

    const handlePrevious = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) => prev - 1)
    }

    const handleNext = () => {
        setIsAutoPlaying(false)
        setCurrentIndex((prev) => prev + 1)
    }

    const handleDotClick = (index: number) => {
        setIsAutoPlaying(false)
        setCurrentIndex(trending.length + index)
    }

    // Resume auto-play after user interaction
    useEffect(() => {
        if (!isAutoPlaying) {
            const timeout = setTimeout(() => {
                setIsAutoPlaying(true)
            }, 5000) // Resume after 5 seconds of inactivity

            return () => clearTimeout(timeout)
        }
    }, [isAutoPlaying, currentIndex])

    // Calculate the actual display index for dots
    const displayIndex = ((currentIndex - trending.length) % trending.length + trending.length) % trending.length

    return (
        <section className="py-16 lg:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">Trending Now</h2>
                        <p className="text-muted-foreground">Hot deals you don't want to miss</p>
                    </div>
                    <Link href="/products" className="hidden sm:flex items-center gap-2 text-sm font-medium hover:underline">
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="relative">
                    {/* Carousel Container */}
                    <div className="overflow-hidden" ref={containerRef}>
                        <div
                            className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
                            style={{
                                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                            }}
                        >
                            {infiniteProducts.map((product, idx) => (
                                <div
                                    key={`${product.id}-${idx}`}
                                    className="flex-shrink-0 px-2"
                                    style={{ width: `${100 / itemsPerView}%` }}
                                >
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/95 backdrop-blur-sm shadow-lg hover:bg-background z-10 hidden sm:flex"
                        onClick={handlePrevious}
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/95 backdrop-blur-sm shadow-lg hover:bg-background z-10 hidden sm:flex"
                        onClick={handleNext}
                        aria-label="Next slide"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Button>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-8">
                        {trending.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => handleDotClick(index)}
                                className={`h-2 rounded-full transition-all ${index === displayIndex
                                    ? "w-8 bg-primary"
                                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
