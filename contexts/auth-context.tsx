"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  email: string
  name: string
  avatar?: string
  phone?: string
  address?: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
}

export interface Order {
  id: string
  userId: string
  items: {
    productId: string
    productName: string
    productImage: string
    quantity: number
    size: string
    color: string
    price: number
  }[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
  shippingAddress: {
    name: string
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  googleSignIn: () => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<boolean>
  wishlist: string[]
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  orders: Order[]
  addOrder: (order: Omit<Order, "id" | "userId" | "createdAt">) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (stored) {
      const userData = JSON.parse(stored)
      setUser(userData)
      // Load user-specific wishlist and orders
      const storedWishlist = localStorage.getItem(`wishlist_${userData.id}`)
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist))
      const storedOrders = localStorage.getItem(`orders_${userData.id}`)
      if (storedOrders) setOrders(JSON.parse(storedOrders))
    }
    setIsLoading(false)
  }, [])

  // Save wishlist when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(wishlist))
    }
  }, [wishlist, user])

  // Save orders when they change
  useEffect(() => {
    if (user) {
      localStorage.setItem(`orders_${user.id}`, JSON.stringify(orders))
    }
  }, [orders, user])

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const foundUser = users.find(
      (u: { email: string; password: string }) => u.email === email && u.password === password,
    )

    if (foundUser) {
      const userData = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        avatar: foundUser.avatar,
        phone: foundUser.phone,
        address: foundUser.address,
      }
      setUser(userData)
      localStorage.setItem("user", JSON.stringify(userData))
      // Load user's wishlist and orders
      const storedWishlist = localStorage.getItem(`wishlist_${userData.id}`)
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist))
      const storedOrders = localStorage.getItem(`orders_${userData.id}`)
      if (storedOrders) setOrders(JSON.parse(storedOrders))
      return true
    }
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.some((u: { email: string }) => u.email === email)) {
      return false
    }

    const newUser = { id: crypto.randomUUID(), name, email, password }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))

    const userData = { id: newUser.id, email: newUser.email, name: newUser.name }
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))
    setWishlist([])
    setOrders([])
    return true
  }

  const googleSignIn = async (): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simulate Google OAuth response
    const googleUser = {
      id: `google_${crypto.randomUUID()}`,
      email: "demo.user@gmail.com",
      name: "Demo User",
      avatar: "/male-avatar-professional.jpg",
    }

    // Check if user exists, if not create one
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    let existingUser = users.find((u: { email: string }) => u.email === googleUser.email)

    if (!existingUser) {
      existingUser = { ...googleUser, password: "" }
      users.push(existingUser)
      localStorage.setItem("users", JSON.stringify(users))
    }

    const userData = {
      id: existingUser.id,
      email: existingUser.email,
      name: existingUser.name,
      avatar: existingUser.avatar,
    }
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))

    // Load user's wishlist and orders
    const storedWishlist = localStorage.getItem(`wishlist_${userData.id}`)
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist))
    const storedOrders = localStorage.getItem(`orders_${userData.id}`)
    if (storedOrders) setOrders(JSON.parse(storedOrders))

    return true
  }

  const logout = () => {
    setUser(null)
    setWishlist([])
    setOrders([])
    localStorage.removeItem("user")
  }

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (!user) return false

    const updatedUser = { ...user, ...data }
    setUser(updatedUser)
    localStorage.setItem("user", JSON.stringify(updatedUser))

    // Also update in users array
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const userIndex = users.findIndex((u: { id: string }) => u.id === user.id)
    if (userIndex > -1) {
      users[userIndex] = { ...users[userIndex], ...data }
      localStorage.setItem("users", JSON.stringify(users))
    }

    return true
  }

  const addToWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) return prev
      return [...prev, productId]
    })
  }

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId))
  }

  const isInWishlist = (productId: string) => wishlist.includes(productId)

  const addOrder = (orderData: Omit<Order, "id" | "userId" | "createdAt">) => {
    if (!user) return

    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
    }

    setOrders((prev) => [newOrder, ...prev])
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        googleSignIn,
        logout,
        updateProfile,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        orders,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
