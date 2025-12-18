import Image from "next/image"
import Link from "next/link"
import { categories } from "@/lib/products"

const categoryImages: Record<string, string> = {
  jeans: "/placeholder.svg?height=600&width=480",
  shirts: "/placeholder.svg?height=600&width=480",
  "t-shirts": "/placeholder.svg?height=600&width=480",
  shoes: "/placeholder.svg?height=600&width=480",
}

export function CategoryGrid() {
  return (
    <section id="categories" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections of premium men&apos;s essentials
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden"
            >
              <Image
                src={categoryImages[category.id] || "/placeholder.svg"}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
                <h3 className="font-medium text-lg text-background">{category.name}</h3>
                <p className="text-sm text-background/70">{category.count} Products</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
