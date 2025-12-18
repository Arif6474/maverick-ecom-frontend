"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/products"
import { useAuth } from "@/contexts/auth-context"
import { Heart } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { user, isInWishlist, addToWishlist, removeFromWishlist } = useAuth()

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      // Could redirect to login or show a toast
      return
    }

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product.id)
    }
  }

  const isWishlisted = isInWishlist(product.id)

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="relative aspect-[4/5] bg-muted rounded-lg overflow-hidden mb-4">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.originalPrice && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-semibold px-2 py-1 rounded">
            Sale
          </span>
        )}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            isWishlisted ? "bg-red-500 text-white" : "bg-white/80 hover:bg-white text-foreground"
          }`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>
      </div>
      <h3 className="font-medium text-sm mb-1 group-hover:underline">{product.name}</h3>
      <div className="flex items-center gap-2">
        <span className="font-semibold">${product.price}</span>
        {product.originalPrice && (
          <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
        )}
      </div>
    </Link>
  )
}
