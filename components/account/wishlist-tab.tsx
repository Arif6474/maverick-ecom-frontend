"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { products } from "@/lib/products"
import { Heart, ShoppingBag, Trash2 } from "lucide-react"

export function WishlistTab() {
  const { wishlist, removeFromWishlist } = useAuth()
  const { addItem } = useCart()

  const wishlistProducts = products.filter((product) => wishlist.includes(product.id))

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (product) {
      addItem(product, product.sizes[0], product.colors[0], 1)
    }
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h1 className="font-serif text-2xl font-medium mb-6">My Wishlist</h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
          <p className="text-muted-foreground mb-4">Your wishlist is empty</p>
          <Button asChild>
            <Link href="/products">Discover Products</Link>
          </Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistProducts.map((product) => (
            <div key={product.id} className="border border-border rounded-lg overflow-hidden group">
              <Link href={`/products/${product.id}`} className="block relative aspect-[3/4]">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                {product.originalPrice && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Sale</span>
                )}
              </Link>
              <div className="p-4">
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-medium text-sm mb-1 hover:underline line-clamp-1">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-medium">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" onClick={() => handleAddToCart(product.id)}>
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => removeFromWishlist(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
