import { toast } from "@/hooks/use-toast"

export const showSuccessToast = (title: string, description?: string) => {
  toast({
    title,
    description,
    variant: "success",
  })
}

export const showErrorToast = (title: string, description?: string) => {
  toast({
    title,
    description,
    variant: "destructive",
  })
}

export const showWarningToast = (title: string, description?: string) => {
  toast({
    title,
    description,
    variant: "warning",
  })
}

export const showInfoToast = (title: string, description?: string) => {
  toast({
    title,
    description,
    variant: "info",
  })
}

export const showCartSuccessToast = (productName: string) => {
  showSuccessToast("Added to cart!", `${productName} has been added to your cart.`)
}

export const showCartErrorToast = (message?: string) => {
  showErrorToast("Failed to add to cart", message || "Please try again.")
}

export const showAuthRequiredToast = () => {
  showInfoToast("Sign in required", "Please sign in to add items to your cart.")
}
