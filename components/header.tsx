"use client"

import Link from "next/link"
import { ShoppingBag, User, Menu, X, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"
import { CartDrawer } from "./cart-drawer"
import { SearchDialog } from "./search-dialog"

const navLinks = [
  { href: "/products?category=jeans", label: "Jeans" },
  { href: "/products?category=shirts", label: "Shirts" },
  { href: "/products?category=t-shirts", label: "T-Shirts" },
  { href: "/products?category=shoes", label: "Shoes" },
]

export function Header() {
  const { totalItems, setIsOpen } = useCart()
  const { user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchDialogOpen, setSearchDialogOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Logo */}
            <Link href="/" className="font-serif text-2xl lg:text-3xl font-semibold tracking-tight">
              MAVERICK
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium tracking-wide uppercase hover:text-muted-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                id="search-button"
                
                variant="ghost"
                size="icon"
                onClick={() => setSearchDialogOpen(true)}
              >
                <Search className="h-5 w-5 size-5" />
              </Button>
              <Link href={user ? "/account" : "/login"}>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5 size-5" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(true)}>
                <ShoppingBag className="h-5 w-5 size-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <nav className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-sm font-medium tracking-wide uppercase hover:bg-muted transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
      <CartDrawer />
      <SearchDialog isOpen={searchDialogOpen} onClose={() => setSearchDialogOpen(false)} />
    </>
  )
}
