import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/placeholder.svg?height=1080&width=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-xl">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-background leading-tight text-balance">
            Optimal style meets exquisite design
          </h1>
          <p className="mt-6 text-lg text-background/80 leading-relaxed">
            Discover our curated collection of premium men&apos;s fashion. Quality craftsmanship for the modern
            gentleman.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="secondary" className="group" asChild>
              <Link href="/products">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-background border-background hover:bg-background hover:text-foreground"
              asChild
            >
              <Link href="#categories">Explore Categories</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
