"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { searchProducts } from "@/lib/products"
import { Search, X } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface SearchDialogProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<ReturnType<typeof searchProducts>>([])
  const router = useRouter()

  useEffect(() => {
    if (query.trim().length >= 2) {
      setResults(searchProducts(query))
    } else {
      setResults([])
    }
  }, [query])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onClose()
        setTimeout(() => {
          const button = document.getElementById("search-button")
          button?.click()
        }, 100)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [onClose])

  const handleResultClick = (productId: string) => {
    router.push(`/products/${productId}`)
    onClose()
    setQuery("")
  }

  const handleClose = () => {
    onClose()
    setQuery("")
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] p-0 gap-0">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="sr-only">Search Products</DialogTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10 h-12 text-base border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              autoFocus
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={() => setQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="border-t" />

        <div className="overflow-y-auto max-h-[60vh] p-4">
          {query.trim().length < 2 && (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Start typing to search products</p>
              <p className="text-xs mt-2 opacity-60">
                Try searching for &quot;jeans&quot;, &quot;shirt&quot;, or &quot;boots&quot;
              </p>
            </div>
          )}

          {query.trim().length >= 2 && results.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No products found for &quot;{query}&quot;</p>
              <p className="text-xs mt-2 opacity-60">Try a different search term</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground px-2 mb-3">
                Found {results.length} {results.length === 1 ? "product" : "products"}
              </p>
              {results.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleResultClick(product.id)}
                  className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <div className="relative w-16 h-16 flex-shrink-0 bg-muted rounded-md overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground capitalize mt-1">
                      {product.category.replace("-", " ")}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="font-semibold">${product.price}</p>
                    {product.originalPrice && (
                      <p className="text-xs text-muted-foreground line-through">
                        ${product.originalPrice}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t p-3 bg-muted/30">
          <p className="text-xs text-muted-foreground text-center">
            Press <kbd className="px-1.5 py-0.5 bg-background border rounded text-xs">Esc</kbd> to
            close • <kbd className="px-1.5 py-0.5 bg-background border rounded text-xs">⌘K</kbd> to
            toggle
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
