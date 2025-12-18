"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { ProductFilters, MobileFilters, type FilterState } from "@/components/product-filters"
import { products, categories, getPriceRange, hasDiscount } from "@/lib/products"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { SlidersHorizontal, ArrowUpDown } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get("category")
  const priceRange = getPriceRange()

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState("newest")
  const [filters, setFilters] = useState<FilterState>({
    colors: [],
    sizes: [],
    priceRange: [priceRange.min, priceRange.max],
    onSale: false,
  })

  const resetFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      priceRange: [priceRange.min, priceRange.max],
      onSale: false,
    })
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      // Category filter
      if (selectedCategory && product.category !== selectedCategory) {
        return false
      }

      // Color filter
      if (filters.colors.length > 0) {
        const hasMatchingColor = product.colors.some((c) => filters.colors.includes(c))
        if (!hasMatchingColor) return false
      }

      // Size filter
      if (filters.sizes.length > 0) {
        const hasMatchingSize = product.sizes.some((s) => filters.sizes.includes(s))
        if (!hasMatchingSize) return false
      }

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false
      }

      // On sale filter
      if (filters.onSale && !hasDiscount(product)) {
        return false
      }

      return true
    })

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "newest":
      default:
        // Products are already in newest order (by ID)
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id))
        break
    }

    return result
  }, [selectedCategory, filters, sortBy])

  const activeFilterCount =
    filters.colors.length +
    filters.sizes.length +
    (filters.onSale ? 1 : 0) +
    (filters.priceRange[0] > priceRange.min || filters.priceRange[1] < priceRange.max ? 1 : 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">
              {selectedCategory
                ? categories.find((c) => c.id === selectedCategory)?.name || "Products"
                : "All Products"}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block lg:w-64 flex-shrink-0">
              {/* Categories */}
              <div className="mb-8">
                <h2 className="font-semibold mb-4">Categories</h2>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/products"
                      className={`block py-2 text-sm transition-colors ${!selectedCategory
                          ? "font-semibold text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      All Products
                    </Link>
                  </li>
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/products?category=${category.id}`}
                        className={`block py-2 text-sm transition-colors ${selectedCategory === category.id
                            ? "font-semibold text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        {category.name} ({category.count})
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Filters */}
              <ProductFilters filters={filters} onFiltersChange={setFilters} onReset={resetFilters} />
            </aside>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-6 gap-4">
                <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>

                <div className="flex items-center gap-3">
                  {/* Sort Dropdown - Desktop */}
                  <div className="hidden sm:flex items-center gap-2">
                    <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[180px] h-9">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden bg-transparent"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="ml-2 bg-foreground text-background text-xs px-1.5 py-0.5 rounded-full">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Mobile Sort Dropdown */}
              <div className="sm:hidden mb-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Mobile Category Pills */}
              <div className="flex gap-2 overflow-x-auto pb-4 lg:hidden scrollbar-hide mb-4">
                <Link
                  href="/products"
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${!selectedCategory ? "bg-foreground text-background" : "bg-muted hover:bg-muted/80"
                    }`}
                >
                  All
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?category=${category.id}`}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${selectedCategory === category.id ? "bg-foreground text-background" : "bg-muted hover:bg-muted/80"
                      }`}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No products match your filters.</p>
                  <Button variant="outline" onClick={resetFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Mobile Filters Drawer */}
      <MobileFilters
        filters={filters}
        onFiltersChange={setFilters}
        onReset={resetFilters}
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
      />
    </div>
  )
}
