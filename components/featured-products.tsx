import { products } from "@/lib/products"
import { ProductCard } from "./product-card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FeaturedProducts() {
  const featured = products.slice(0, 4)

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-4">Featured Products</h2>
            <p className="text-muted-foreground">Handpicked selections from our latest collection</p>
          </div>
          <Link href="/products" className="hidden sm:flex items-center gap-2 text-sm font-medium hover:underline">
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          href="/products"
          className="sm:hidden flex items-center justify-center gap-2 mt-8 text-sm font-medium hover:underline"
        >
          View All Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
