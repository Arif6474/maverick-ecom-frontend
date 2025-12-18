"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { ChevronLeft, CreditCard, Lock, Loader2, Check } from "lucide-react"

type CheckoutStep = "shipping" | "payment" | "confirmation"

interface ShippingInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  apartment: string
  city: string
  state: string
  zip: string
  country: string
}

interface PaymentInfo {
  cardNumber: string
  cardName: string
  expiry: string
  cvv: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const [step, setStep] = useState<CheckoutStep>("shipping")
  const [isProcessing, setIsProcessing] = useState(false)

  const [shipping, setShipping] = useState<ShippingInfo>({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ").slice(1).join(" ") || "",
    email: user?.email || "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  })

  const [payment, setPayment] = useState<PaymentInfo>({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const shippingCost = totalPrice > 100 ? 0 : 9.99
  const tax = totalPrice * 0.08
  const grandTotal = totalPrice + shippingCost + tax

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-2xl font-medium mb-4">Your cart is empty</h1>
            <Button asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const validateShipping = () => {
    const newErrors: Record<string, string> = {}

    if (!shipping.firstName.trim()) newErrors.firstName = "First name is required"
    if (!shipping.lastName.trim()) newErrors.lastName = "Last name is required"
    if (!shipping.email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(shipping.email)) newErrors.email = "Invalid email format"
    if (!shipping.phone.trim()) newErrors.phone = "Phone is required"
    if (!shipping.address.trim()) newErrors.address = "Address is required"
    if (!shipping.city.trim()) newErrors.city = "City is required"
    if (!shipping.state.trim()) newErrors.state = "State is required"
    if (!shipping.zip.trim()) newErrors.zip = "ZIP code is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors: Record<string, string> = {}

    if (!payment.cardNumber.trim()) newErrors.cardNumber = "Card number is required"
    else if (payment.cardNumber.replace(/\s/g, "").length < 16) newErrors.cardNumber = "Invalid card number"
    if (!payment.cardName.trim()) newErrors.cardName = "Name on card is required"
    if (!payment.expiry.trim()) newErrors.expiry = "Expiry date is required"
    if (!payment.cvv.trim()) newErrors.cvv = "CVV is required"
    else if (payment.cvv.length < 3) newErrors.cvv = "Invalid CVV"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateShipping()) {
      setStep("payment")
    }
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validatePayment()) return

    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    clearCart()
    setStep("confirmation")
  }

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim()
      .slice(0, 19)
  }

  const formatExpiry = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1/$2")
      .slice(0, 5)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Link */}
          {step !== "confirmation" && (
            <Link
              href="/cart"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Cart
            </Link>
          )}

          {/* Progress Steps */}
          {step !== "confirmation" && (
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === "shipping" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step === "payment" ? <Check className="h-4 w-4" /> : "1"}
                </div>
                <span className="text-sm font-medium">Shipping</span>
              </div>
              <div className="w-12 h-px bg-border mx-2" />
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === "payment" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  2
                </div>
                <span className="text-sm">Payment</span>
              </div>
            </div>
          )}

          {step === "confirmation" ? (
            <div className="max-w-lg mx-auto text-center py-16">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="font-serif text-3xl font-medium mb-4">Order Confirmed!</h1>
              <p className="text-muted-foreground mb-2">
                Thank you for your purchase. Your order has been placed successfully.
              </p>
              <p className="text-muted-foreground mb-8">A confirmation email has been sent to {shipping.email}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/account">View Orders</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Form Section */}
              <div>
                {step === "shipping" && (
                  <form onSubmit={handleShippingSubmit}>
                    <h2 className="font-serif text-2xl font-medium mb-6">Shipping Information</h2>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={shipping.firstName}
                            onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                            className={errors.firstName ? "border-destructive" : ""}
                          />
                          {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={shipping.lastName}
                            onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                            className={errors.lastName ? "border-destructive" : ""}
                          />
                          {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={shipping.email}
                          onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={shipping.phone}
                          onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                          className={errors.phone ? "border-destructive" : ""}
                        />
                        {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          value={shipping.address}
                          onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                          className={errors.address ? "border-destructive" : ""}
                        />
                        {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                        <Input
                          id="apartment"
                          value={shipping.apartment}
                          onChange={(e) => setShipping({ ...shipping, apartment: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={shipping.city}
                            onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                            className={errors.city ? "border-destructive" : ""}
                          />
                          {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={shipping.state}
                            onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                            className={errors.state ? "border-destructive" : ""}
                          />
                          {errors.state && <p className="text-xs text-destructive">{errors.state}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="zip">ZIP Code</Label>
                          <Input
                            id="zip"
                            value={shipping.zip}
                            onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                            className={errors.zip ? "border-destructive" : ""}
                          />
                          {errors.zip && <p className="text-xs text-destructive">{errors.zip}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={shipping.country}
                            onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                            disabled
                          />
                        </div>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full mt-8">
                      Continue to Payment
                    </Button>
                  </form>
                )}

                {step === "payment" && (
                  <form onSubmit={handlePaymentSubmit}>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-2xl font-medium">Payment Details</h2>
                      <button
                        type="button"
                        onClick={() => setStep("shipping")}
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        Edit Shipping
                      </button>
                    </div>

                    <div className="bg-muted rounded-lg p-4 mb-6">
                      <p className="text-sm font-medium mb-1">Shipping to:</p>
                      <p className="text-sm text-muted-foreground">
                        {shipping.firstName} {shipping.lastName}
                        <br />
                        {shipping.address}
                        {shipping.apartment && `, ${shipping.apartment}`}
                        <br />
                        {shipping.city}, {shipping.state} {shipping.zip}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <div className="relative">
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={payment.cardNumber}
                            onChange={(e) => setPayment({ ...payment, cardNumber: formatCardNumber(e.target.value) })}
                            className={errors.cardNumber ? "border-destructive pr-10" : "pr-10"}
                          />
                          <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        </div>
                        {errors.cardNumber && <p className="text-xs text-destructive">{errors.cardNumber}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cardName">Name on Card</Label>
                        <Input
                          id="cardName"
                          placeholder="John Doe"
                          value={payment.cardName}
                          onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                          className={errors.cardName ? "border-destructive" : ""}
                        />
                        {errors.cardName && <p className="text-xs text-destructive">{errors.cardName}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            value={payment.expiry}
                            onChange={(e) => setPayment({ ...payment, expiry: formatExpiry(e.target.value) })}
                            className={errors.expiry ? "border-destructive" : ""}
                          />
                          {errors.expiry && <p className="text-xs text-destructive">{errors.expiry}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            maxLength={4}
                            value={payment.cvv}
                            onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "") })}
                            className={errors.cvv ? "border-destructive" : ""}
                          />
                          {errors.cvv && <p className="text-xs text-destructive">{errors.cvv}</p>}
                        </div>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full mt-8" disabled={isProcessing}>
                      {isProcessing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="mr-2 h-4 w-4" />
                          Pay ${grandTotal.toFixed(2)}
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center mt-4 flex items-center justify-center gap-1">
                      <Lock className="h-3 w-3" />
                      Your payment is secured with industry-standard encryption
                    </p>
                  </form>
                )}
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
                  <h2 className="font-semibold text-lg mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                        <div className="relative w-16 h-20 bg-muted rounded overflow-hidden flex-shrink-0">
                          <Image
                            src={item.product.image || "/placeholder.svg"}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.size} / {item.color}
                          </p>
                          <p className="text-sm font-semibold mt-1">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between font-semibold text-lg pt-4 border-t border-border">
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
