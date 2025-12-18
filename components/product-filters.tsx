"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { getAllColors, getAllSizes, getPriceRange } from "@/lib/products"
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from "lucide-react"

export interface FilterState {
  colors: string[]
  sizes: string[]
  priceRange: [number, number]
  onSale: boolean
}

interface ProductFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onReset: () => void
}

export function ProductFilters({ filters, onFiltersChange, onReset }: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    colors: true,
    sizes: true,
    price: true,
    discount: true,
  })

  const allColors = getAllColors()
  const allSizes = getAllSizes()
  const priceRange = getPriceRange()

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const toggleColor = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color]
    onFiltersChange({ ...filters, colors: newColors })
  }

  const toggleSize = (size: string) => {
    const newSizes = filters.sizes.includes(size) ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size]
    onFiltersChange({ ...filters, sizes: newSizes })
  }

  const hasActiveFilters =
    filters.colors.length > 0 ||
    filters.sizes.length > 0 ||
    filters.priceRange[0] > priceRange.min ||
    filters.priceRange[1] < priceRange.max ||
    filters.onSale

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onReset} className="h-auto p-0 text-sm text-muted-foreground">
            Clear all
          </Button>
        )}
      </div>

      {/* Colors */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("colors")}
          className="flex items-center justify-between w-full text-left font-medium mb-3"
        >
          Colors
          {filters.colors.length > 0 && (
            <span className="text-xs bg-foreground text-background px-2 py-0.5 rounded-full mr-2">
              {filters.colors.length}
            </span>
          )}
          {expandedSections.colors ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.colors && (
          <div className="space-y-2">
            {allColors.map((color) => (
              <div key={color} className="flex items-center gap-2">
                <Checkbox
                  id={`color-${color}`}
                  checked={filters.colors.includes(color)}
                  onCheckedChange={() => toggleColor(color)}
                />
                <Label htmlFor={`color-${color}`} className="text-sm font-normal cursor-pointer">
                  {color}
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sizes */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("sizes")}
          className="flex items-center justify-between w-full text-left font-medium mb-3"
        >
          Sizes
          {filters.sizes.length > 0 && (
            <span className="text-xs bg-foreground text-background px-2 py-0.5 rounded-full mr-2">
              {filters.sizes.length}
            </span>
          )}
          {expandedSections.sizes ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.sizes && (
          <div className="space-y-4">
            {allSizes.map((sizeGroup) => (
              <div key={sizeGroup.category}>
                <p className="text-xs text-muted-foreground mb-2">{sizeGroup.category}</p>
                <div className="flex flex-wrap gap-2">
                  {sizeGroup.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-3 py-1.5 text-sm border rounded-md transition-colors ${
                        filters.sizes.includes(size)
                          ? "bg-foreground text-background border-foreground"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full text-left font-medium mb-3"
        >
          Price Range
          {expandedSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <Slider
              min={priceRange.min}
              max={priceRange.max}
              step={5}
              value={filters.priceRange}
              onValueChange={(value) => onFiltersChange({ ...filters, priceRange: value as [number, number] })}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">${filters.priceRange[0]}</span>
              <span className="text-muted-foreground">${filters.priceRange[1]}</span>
            </div>
          </div>
        )}
      </div>

      {/* On Sale */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("discount")}
          className="flex items-center justify-between w-full text-left font-medium mb-3"
        >
          Discount
          {expandedSections.discount ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {expandedSections.discount && (
          <div className="flex items-center gap-2">
            <Checkbox
              id="on-sale"
              checked={filters.onSale}
              onCheckedChange={(checked) => onFiltersChange({ ...filters, onSale: checked as boolean })}
            />
            <Label htmlFor="on-sale" className="text-sm font-normal cursor-pointer">
              On Sale
            </Label>
          </div>
        )}
      </div>

      {/* Active Filters Tags */}
      {hasActiveFilters && (
        <div className="border-t border-border pt-4">
          <p className="text-xs text-muted-foreground mb-2">Active Filters</p>
          <div className="flex flex-wrap gap-2">
            {filters.colors.map((color) => (
              <button
                key={color}
                onClick={() => toggleColor(color)}
                className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs"
              >
                {color}
                <X className="h-3 w-3" />
              </button>
            ))}
            {filters.sizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs"
              >
                {size}
                <X className="h-3 w-3" />
              </button>
            ))}
            {filters.onSale && (
              <button
                onClick={() => onFiltersChange({ ...filters, onSale: false })}
                className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs"
              >
                On Sale
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Mobile filter drawer
export function MobileFilters({
  filters,
  onFiltersChange,
  onReset,
  isOpen,
  onClose,
}: ProductFiltersProps & { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-background overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
          <h2 className="font-semibold">Filters</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="p-4">
          <ProductFilters filters={filters} onFiltersChange={onFiltersChange} onReset={onReset} />
        </div>
        <div className="sticky bottom-0 bg-background border-t border-border p-4">
          <Button className="w-full" onClick={onClose}>
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  )
}
