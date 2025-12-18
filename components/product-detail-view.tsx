"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/lib/products"
import { Check, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react"
import { toast } from "sonner"
import { ImageMagnifier } from "./image-magnifier"
import { SizeGuideDialog } from "./size-guide-dialog"
import Image from "next/image"

interface ProductDetailViewProps {
  product: Product
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size")
      return
    }
    addItem(product, selectedSize, selectedColor, quantity)
    toast.success(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart`)
  }

  const allImages = [product.image, ...product.images]

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Image Gallery */}
      <div className="space-y-4">
        {/* Main Image with Magnifier */}
        <div className="relative aspect-[4/5] bg-muted rounded-lg overflow-hidden">
          <ImageMagnifier
            src={allImages[selectedImage] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full"
          />
          {product.originalPrice && (
            <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-sm font-semibold px-3 py-1 rounded z-10">
              Sale
            </span>
          )}
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-4 gap-2">
          {allImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`relative aspect-square bg-muted rounded-lg overflow-hidden ring-2 transition-all ${selectedImage === index ? "ring-primary" : "ring-transparent hover:ring-muted-foreground/30"
                }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${product.name} view ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="lg:py-4">
        <div className="space-y-6">
          {/* Title and Price */}
          <div>
            <h1 className="font-serif text-2xl lg:text-3xl font-medium mb-2">{product.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Color Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Color</span>
              <span className="text-sm text-muted-foreground">{selectedColor}</span>
            </div>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg border text-sm transition-all ${selectedColor === color
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-muted-foreground"
                    }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Size</span>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="text-sm text-muted-foreground underline hover:text-foreground"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3rem] px-3 py-2 rounded-lg border text-sm font-medium transition-all ${selectedSize === size
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-muted-foreground"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-muted transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-muted transition-colors">
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="text-center">
              <Truck className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Free Shipping</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">30-Day Returns</p>
            </div>
            <div className="text-center">
              <Shield className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">2-Year Warranty</p>
            </div>
          </div>

          {/* Product Details */}
          <div className="pt-6 border-t border-border">
            <h2 className="font-medium mb-3">Product Details</h2>
            <ul className="space-y-2">
              {product.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 mt-0.5 text-foreground flex-shrink-0" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <SizeGuideDialog
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  )
}
