export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: "jeans" | "shirts" | "t-shirts" | "shoes"
  image: string
  images: string[]
  sizes: string[]
  colors: string[]
  description: string
  details: string[]
  inStock: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Slim Fit Dark Wash Jeans",
    price: 89,
    originalPrice: 120,
    category: "jeans",
    image: "/dark-blue-slim-fit-mens-jeans-on-white-background.jpg",
    images: [
      "/dark-blue-slim-fit-mens-jeans-front-view.jpg",
      "/dark-blue-slim-fit-mens-jeans-back-view.jpg",
      "/dark-blue-slim-fit-mens-jeans-detail-view.jpg",
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Dark Blue", "Black", "Light Blue"],
    description: "Classic slim fit jeans crafted from premium stretch denim for all-day comfort.",
    details: ["98% Cotton, 2% Elastane", "Slim fit through hip and thigh", "Machine washable", "Imported"],
    inStock: true,
  },
  {
    id: "2",
    name: "Oxford Button-Down Shirt",
    price: 75,
    category: "shirts",
    image: "/white-oxford-button-down-dress-shirt-mens.jpg",
    images: [
      "/white-oxford-shirt-front-view.jpg",
      "/white-oxford-shirt-back-view.jpg",
      "/white-oxford-shirt-collar-detail.jpg",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Pink"],
    description: "Timeless oxford cloth button-down shirt, perfect for both casual and formal occasions.",
    details: ["100% Cotton Oxford cloth", "Button-down collar", "Chest pocket", "Machine washable"],
    inStock: true,
  },
  {
    id: "3",
    name: "Premium Cotton Crew Neck",
    price: 45,
    category: "t-shirts",
    image: "/black-premium-cotton-crew-neck-t-shirt-mens.jpg",
    images: ["/black-t-shirt-front.png", "/black-t-shirt-back.png", "/black-t-shirt-fabric-detail.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Navy", "Grey"],
    description: "Essential crew neck tee made from ultra-soft premium cotton.",
    details: ["100% Premium Pima Cotton", "Relaxed fit", "Pre-shrunk", "Made in Portugal"],
    inStock: true,
  },
  {
    id: "4",
    name: "Italian Leather Chelsea Boots",
    price: 245,
    originalPrice: 295,
    category: "shoes",
    image: "/brown-italian-leather-chelsea-boots-mens.jpg",
    images: [
      "/brown-chelsea-boots-side-view.jpg",
      "/brown-chelsea-boots-front-view.jpg",
      "/brown-chelsea-boots-sole-detail.jpg",
    ],
    sizes: ["7", "8", "9", "10", "11", "12", "13"],
    colors: ["Brown", "Black"],
    description: "Handcrafted Italian leather Chelsea boots with elastic side panels.",
    details: [
      "Full-grain Italian leather",
      "Leather sole with rubber heel",
      "Elastic side panels",
      "Handmade in Italy",
    ],
    inStock: true,
  },
  {
    id: "5",
    name: "Relaxed Fit Chinos",
    price: 95,
    category: "jeans",
    image: "/khaki-relaxed-fit-chino-pants-mens.jpg",
    images: ["/khaki-chinos-front.jpg", "/khaki-chinos-back.jpg", "/khaki-chinos-detail.jpg"],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Khaki", "Navy", "Olive"],
    description: "Comfortable relaxed fit chinos perfect for everyday wear.",
    details: ["97% Cotton, 3% Elastane", "Relaxed fit", "Slash pockets", "Machine washable"],
    inStock: true,
  },
  {
    id: "6",
    name: "Linen Blend Camp Shirt",
    price: 85,
    category: "shirts",
    image: "/beige-linen-camp-collar-shirt-mens.jpg",
    images: ["/linen-shirt-front.jpg", "/linen-shirt-back.jpg", "/linen-shirt-detail.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Beige", "White", "Light Blue"],
    description: "Breathable linen blend camp collar shirt for warm weather style.",
    details: ["55% Linen, 45% Cotton", "Camp collar", "Relaxed fit", "Machine washable"],
    inStock: true,
  },
  {
    id: "7",
    name: "Graphic Print Tee",
    price: 55,
    category: "t-shirts",
    image: "/white-graphic-print-tshirt-mens.jpg",
    images: ["/graphic-tee-front.jpg", "/graphic-tee-back.jpg", "/graphic-tee-detail.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black"],
    description: "Bold graphic print tee featuring exclusive artist collaboration.",
    details: ["100% Cotton", "Screen printed graphics", "Regular fit", "Made in USA"],
    inStock: true,
  },
  {
    id: "8",
    name: "White Leather Sneakers",
    price: 165,
    category: "shoes",
    image: "/white-leather-minimalist-sneakers-mens.jpg",
    images: ["/white-sneakers-side.jpg", "/white-sneakers-top.jpg", "/white-sneakers-detail.jpg"],
    sizes: ["7", "8", "9", "10", "11", "12", "13"],
    colors: ["White", "Black", "Navy"],
    description: "Clean, minimalist leather sneakers for everyday versatility.",
    details: ["Full-grain leather upper", "Cushioned insole", "Rubber outsole", "Made in Portugal"],
    inStock: true,
  },
]

export const categories = [
  { id: "jeans", name: "Jeans", count: products.filter((p) => p.category === "jeans").length },
  { id: "shirts", name: "Shirts", count: products.filter((p) => p.category === "shirts").length },
  { id: "t-shirts", name: "T-Shirts", count: products.filter((p) => p.category === "t-shirts").length },
  { id: "shoes", name: "Shoes", count: products.filter((p) => p.category === "shoes").length },
]

export function getAllColors(): string[] {
  const colorSet = new Set<string>()
  products.forEach((p) => p.colors.forEach((c) => colorSet.add(c)))
  return Array.from(colorSet).sort()
}

export function getAllSizes(): { category: string; sizes: string[] }[] {
  return [
    { category: "Pants", sizes: ["28", "30", "32", "34", "36", "38"] },
    { category: "Tops", sizes: ["S", "M", "L", "XL", "XXL"] },
    { category: "Shoes", sizes: ["7", "8", "9", "10", "11", "12", "13"] },
  ]
}

export function getPriceRange(): { min: number; max: number } {
  const prices = products.map((p) => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function hasDiscount(product: Product): boolean {
  return !!product.originalPrice && product.originalPrice > product.price
}

export function getDiscountPercentage(product: Product): number {
  if (!product.originalPrice) return 0
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
}

export function searchProducts(query: string): Product[] {
  if (!query || query.trim().length < 2) {
    return []
  }

  const searchTerm = query.toLowerCase().trim()

  return products.filter((product) => {
    // Search in product name
    if (product.name.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in category
    if (product.category.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in description
    if (product.description.toLowerCase().includes(searchTerm)) {
      return true
    }

    // Search in colors
    if (product.colors.some((color) => color.toLowerCase().includes(searchTerm))) {
      return true
    }

    return false
  })
}
