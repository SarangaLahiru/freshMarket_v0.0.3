import { notFound } from "next/navigation"
import { ProductDetailClient } from "@/components/product/product-detail-client"
import { apiClient } from "@/lib/api-client"

// Backend API shape (from your response)
type BackendProduct = {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  originalPrice?: number
  categoryId: string
  category?: {
    id: string
    name: string
    slug: string
    image?: string
  }
  image?: string
  unit?: string
  stockCount?: number
  rating?: number
  reviewCount?: number
  isFeatured?: boolean
  isOnSale?: boolean
  inStock?: boolean
  isActive?: boolean
  // If you later add a gallery array, include it here:
  // galleryImages?: string[]
}

type UIProduct = {
  id: string
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  image: string
  category: string
  isOnSale?: boolean
  description?: string
  unit?: string
  images: string[]
  specifications: Record<string, string>
  reviews: Array<{
    id: string
    userName: string
    rating: number
    comment: string
    date: string
  }>
}

function mapToUI(p: BackendProduct): UIProduct {
  const primary = p.image ?? "/placeholder.svg"
  const images = [primary] // if you add p.galleryImages, do: [primary, ...(p.galleryImages ?? [])]

  return {
    id: p.id,
    name: p.name,
    price: p.price,
    originalPrice: p.originalPrice,
    rating: p.rating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    image: primary,
    category: p.category?.name ?? "Misc",
    isOnSale: p.isOnSale,
    description: p.description,
    unit: p.unit,
    images,
    specifications: {
      Category: p.category?.name ?? "—",
      Unit: p.unit ?? "—",
      "In Stock": (p.inStock ?? true) ? "Yes" : "No",
    },
    reviews: [], // fill when backend provides reviews
  }
}

interface ProductPageProps {
  params: { id: string }
}

export default async function ProductPage({ params }: ProductPageProps) {
  // apiClient.getProduct returns ApiResponse<T>; narrow the type here:
  const res = await apiClient.getProduct(params.id) as {
    success: boolean
    data?: BackendProduct
  }
console.log("debug product",res)
  if (!res?.success || !res.data) {
    notFound()
  }

  const uiProduct = mapToUI(res.data)
  return <ProductDetailClient product={uiProduct} />
}

export async function generateStaticParams() {
  return [
    { id: "1" }, { id: "2" }, { id: "3" }, { id: "4" },
    { id: "5" }, { id: "6" }, { id: "7" }, { id: "8" },
  ]
}
