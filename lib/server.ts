export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  isOnSale?: boolean;
  isFeatured?: boolean;
  description?: string;
  inStock?: boolean;
  unit?: string;
  stockCount?: number;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  // icon: string
  productCount: number;
  image?: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
  organization_id: string;
  user_id: string;
  product: {
    id: string;
    name: string;
    price: number;
    original_price?: number;
    image: string;
    images?: { url: string }[];
    unit?: string;
    description?: string;
    category_id: string;
    organization_id: string;
    slug: string;
    in_stock: boolean;
    stock_count: number;
    is_featured?: boolean;
    is_on_sale?: boolean;
    rating?: number;
    review_count?: number;
    created_at: string;
    updated_at: string;
    category: {
      id: string;
      organization_id: string;
      name: string;
      slug: string;
      image: string;
    };
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  isVerified: boolean;
  createdAt: string;
}

export interface Address {
  id: string;
  type: "home" | "work" | "other";
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

export interface OTPResponse {
  success: boolean;
  message: string;
  otpId?: string;
}

export interface Offer {
  id: string;
  type:
    | "percentage"
    | "fixed_amount"
    | "buy_one_get_one"
    | "flash_sale"
    | "bundle";
  title: string;
  description: string;
  value: number; // percentage or fixed amount
  minPurchase?: number;
  maxDiscount?: number;
  validUntil: string;
  isActive: boolean;
  applicableProducts?: string[];
  applicableCategories?: string[];
  usageLimit?: number;
  usedCount: number;
}

export interface ProductWithOffer extends Product {
  offer?: Offer;
  finalPrice: number;
  savings?: number;
}

// Dummy Data
const DUMMY_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Organic Avocados",
    price: 4.99,
    originalPrice: 6.99,
    rating: 4.8,
    reviewCount: 124,
    image: "/organic-avocados.png",
    category: "fruits",
    isOnSale: true,
    isFeatured: true,
    description: "Fresh organic avocados, perfect for guacamole and salads",
    inStock: true,
    unit: "per bag (3 pieces)",
    stockCount: 45,
    tags: ["organic", "fresh", "healthy"],
  },
  {
    id: "2",
    name: "Fresh Salmon Fillet",
    price: 18.99,
    rating: 4.9,
    reviewCount: 89,
    image: "/fresh-salmon-fillet.jpg",
    category: "seafood",
    isFeatured: true,
    description: "Premium Atlantic salmon, wild-caught and sustainably sourced",
    inStock: true,
    unit: "per lb",
    stockCount: 12,
    tags: ["premium", "wild-caught", "protein"],
  },
  {
    id: "3",
    name: "Artisan Sourdough Bread",
    price: 5.49,
    rating: 4.7,
    reviewCount: 156,
    image: "/artisan-sourdough.png",
    category: "bakery",
    description: "Handcrafted sourdough bread with crispy crust",
    inStock: true,
    unit: "per loaf",
    stockCount: 8,
    tags: ["artisan", "handcrafted", "fresh"],
  },
  {
    id: "4",
    name: "Grass-Fed Ribeye Steak",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.9,
    reviewCount: 67,
    image: "/grass-fed-ribeye-steak.jpg",
    category: "meat",
    isOnSale: true,
    description: "Premium grass-fed ribeye steak, aged to perfection",
    inStock: true,
    unit: "per lb",
    stockCount: 6,
    tags: ["grass-fed", "premium", "aged"],
  },
  {
    id: "5",
    name: "Organic Baby Spinach",
    price: 3.99,
    rating: 4.6,
    reviewCount: 203,
    image: "/organic-baby-spinach-leaves.jpg",
    category: "vegetables",
    description: "Fresh organic baby spinach leaves, perfect for salads",
    inStock: true,
    unit: "per bag (5 oz)",
    stockCount: 32,
    tags: ["organic", "leafy", "healthy"],
  },
  {
    id: "6",
    name: "Farm Fresh Eggs",
    price: 4.49,
    rating: 4.8,
    reviewCount: 312,
    image: "/farm-fresh-eggs.jpg",
    category: "dairy",
    description: "Free-range farm fresh eggs from local farms",
    inStock: true,
    unit: "per dozen",
    stockCount: 24,
    tags: ["free-range", "local", "fresh"],
  },
  {
    id: "7",
    name: "Organic Whole Milk",
    price: 3.79,
    rating: 4.7,
    reviewCount: 189,
    image: "/organic-whole-milk.jpg",
    category: "dairy",
    description: "Organic whole milk from grass-fed cows",
    inStock: true,
    unit: "per gallon",
    stockCount: 18,
    tags: ["organic", "grass-fed", "creamy"],
  },
  {
    id: "8",
    name: "Fresh Blueberries",
    price: 5.99,
    originalPrice: 7.99,
    rating: 4.8,
    reviewCount: 145,
    image: "/fresh-blueberries.jpg",
    category: "fruits",
    isOnSale: true,
    description: "Sweet and juicy fresh blueberries, perfect for breakfast",
    inStock: true,
    unit: "per pint",
    stockCount: 28,
    tags: ["sweet", "antioxidants", "fresh"],
  },
];

const DUMMY_CATEGORIES: Category[] = [
  {
    id: "vegetables",
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "meat",
    name: "Fish & Meats",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=640&q=80&auto=format&fit=crop",
    productCount: 126,
  },
  {
    id: "desserts",
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1509440159598-8b09d1e8be0d?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "beverages",
    name: "Drinks & Juice",
    image:
      "https://images.unsplash.com/photo-1544126592-807ade2159f9?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "animals-food",
    name: "Animals Food",
    image:
      "https://images.unsplash.com/photo-1580674286833-1c6f2b8a3b9a?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "fresh-fruits",
    name: "Fresh Fruits",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "candy",
    name: "Yummy Candy",
    image:
      "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
  {
    id: "meat-2",
    name: "Fish & Meats",
    image:
      "https://images.unsplash.com/photo-1546069901-5ec6a79120b0?w=640&q=80&auto=format&fit=crop",
    productCount: 125,
  },
];

const DUMMY_OFFERS: Offer[] = [
  {
    id: "flash_sale_1",
    type: "percentage",
    title: "Flash Sale 30% Off",
    description: "Limited time offer on selected fresh produce",
    value: 30,
    validUntil: "2024-12-31T23:59:59Z",
    isActive: true,
    applicableCategories: ["fruits", "vegetables"],
    usageLimit: 100,
    usedCount: 23,
  },
  {
    id: "bogo_meat",
    type: "buy_one_get_one",
    title: "Buy 1 Get 1 Free",
    description: "Premium meat selection - buy one get one free",
    value: 50,
    validUntil: "2024-12-25T23:59:59Z",
    isActive: true,
    applicableCategories: ["meat"],
    usageLimit: 50,
    usedCount: 12,
  },
  {
    id: "new_customer",
    type: "fixed_amount",
    title: "$10 Off First Order",
    description: "Welcome bonus for new customers",
    value: 10,
    minPurchase: 50,
    validUntil: "2024-12-31T23:59:59Z",
    isActive: true,
    usageLimit: 1000,
    usedCount: 156,
  },
];
// Dummy Banner Data
const DUMMY_BANNERS = [
  {
    id: 1,
    title: "Daily Grocery Order",
    subtitle: "Get Express Delivery",
    description:
      "Fresh ingredients delivered to your doorstep in under 30 minutes",
    image:
      "https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-fresh-assortment-of-colorful-vegetables-png-image_16182666.png",
    imageAlt: "Fresh vegetables in a basket",
    icon: "Leaf",
  },
  {
    id: 2,
    title: "Fresh Produce Sale",
    subtitle: "Up to 30% Off Today",
    description: "Premium quality fruits and vegetables at unbeatable prices",
    image:
      "https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-fresh-assortment-of-colorful-vegetables-png-image_16182666.png",
    imageAlt: "Assorted fruits splash",
    icon: "Star",
  },
  {
    id: 3,
    title: "Local Farm Fresh",
    subtitle: "Same Day Delivery",
    description: "Supporting local farmers with the freshest seasonal produce",
    image:
      "https://png.pngtree.com/png-vector/20250506/ourmid/pngtree-fresh-assortment-of-colorful-vegetables-png-image_16182666.png",
    imageAlt: "Seasonal farm produce",
    icon: "Zap",
  },
];

// API Functions
export const api = {
  //Hero banner
  async getBanners(): Promise<any[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return DUMMY_BANNERS;
  },

  // Products API
  async getProducts(params?: {
    category?: string;
    search?: string;
    featured?: boolean;
    onSale?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ products: Product[]; total: number }> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay

    let filteredProducts = [...DUMMY_PRODUCTS];

    if (params?.category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === params.category
      );
    }

    if (params?.search) {
      const searchTerm = params.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.description?.toLowerCase().includes(searchTerm)
      );
    }

    if (params?.featured) {
      filteredProducts = filteredProducts.filter((p) => p.isFeatured);
    }

    if (params?.onSale) {
      filteredProducts = filteredProducts.filter((p) => p.isOnSale);
    }

    const total = filteredProducts.length;
    const offset = params?.offset || 0;
    const limit = params?.limit || 20;

    const products = filteredProducts.slice(offset, offset + limit);

    return { products, total };
  },

  async getProduct(id: string): Promise<Product | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return DUMMY_PRODUCTS.find((p) => p.id === id) || null;
  },

  async getFeaturedProducts(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return DUMMY_PRODUCTS.filter((p) => p.isFeatured);
  },

  async getFlashSaleProducts(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return DUMMY_PRODUCTS.filter((p) => p.isOnSale);
  },

  // Categories API
  async getCategories(): Promise<Category[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return DUMMY_CATEGORIES;
  },

  async getCategoryProducts(categoryId: string): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return DUMMY_PRODUCTS.filter((p) => p.category === categoryId);
  },

  // Cart API
  async getCart(): Promise<CartItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Return dummy cart items
    return [
      {
        id: "1",
        productId: "1",
        name: "Organic Avocados",
        price: 4.99,
        quantity: 2,
        image: "/organic-avocados.png",
        unit: "per bag (3 pieces)",
      },
      {
        id: "2",
        productId: "2",
        name: "Fresh Salmon Fillet",
        price: 18.99,
        quantity: 1,
        image: "/fresh-salmon-fillet.jpg",
        unit: "per lb",
      },
    ];
  },

  async addToCart(productId: string, quantity: number): Promise<CartItem> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const product = DUMMY_PRODUCTS.find((p) => p.id === productId);
    if (!product) throw new Error("Product not found");

    return {
      id: Date.now().toString(),
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      unit: product.unit,
    };
  },

  async updateCartItem(itemId: string, quantity: number): Promise<CartItem> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Return updated cart item (dummy)
    const product = DUMMY_PRODUCTS[0];
    return {
      id: itemId,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      unit: product.unit,
    };
  },

  async removeFromCart(itemId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Simulate removal
  },

  // User API
  async getUser(): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      avatar: "/diverse-user-avatars.png",
      addresses: [
        {
          id: "1",
          type: "home",
          street: "123 Main Street",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          isDefault: true,
        },
        {
          id: "2",
          type: "work",
          street: "456 Business Ave",
          city: "New York",
          state: "NY",
          zipCode: "10002",
          isDefault: false,
        },
      ],
      isVerified: true,
      createdAt: "2024-01-01T00:00:00Z",
    };
  },

  async updateUser(userData: Partial<User>): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    // Return updated user (dummy)
    return {
      id: "1",
      name: userData.name || "John Doe",
      email: userData.email || "john.doe@example.com",
      phone: userData.phone || "+1 (555) 123-4567",
      avatar: userData.avatar || "/diverse-user-avatars.png",
      addresses: userData.addresses || [],
      isVerified: true,
      createdAt: "2024-01-01T00:00:00Z",
    };
  },

  // Authentication API
  async sendOTP(email: string, phone?: string): Promise<OTPResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate OTP sending
    return {
      success: true,
      message: "OTP sent successfully",
      otpId: `otp_${Date.now()}`,
    };
  },

  async verifyOTP(otpId: string, otp: string): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Simulate OTP verification (accept any 6-digit code)
    if (otp.length === 6) {
      return {
        success: true,
        message: "OTP verified successfully",
        token: `token_${Date.now()}`,
        user: {
          id: Date.now().toString(),
          name: "",
          email: "",
          isVerified: true,
          createdAt: new Date().toISOString(),
          addresses: [],
        },
      };
    }

    return {
      success: false,
      message: "Invalid OTP",
    };
  },

  async register(userData: {
    name: string;
    email: string;
    phone?: string;
  }): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    return {
      success: true,
      message: "Registration successful",
      token: `token_${Date.now()}`,
      user: {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        isVerified: true,
        createdAt: new Date().toISOString(),
        addresses: [],
      },
    };
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Simulate login (accept any email/password)
    return {
      success: true,
      message: "Login successful",
      token: `token_${Date.now()}`,
      user: {
        id: "1",
        name: "John Doe",
        email: email,
        phone: "+1 (555) 123-4567",
        avatar: "/diverse-user-avatars.png",
        isVerified: true,
        createdAt: "2024-01-01T00:00:00Z",
        addresses: [
          {
            id: "1",
            type: "home",
            street: "123 Main Street",
            city: "New York",
            state: "NY",
            zipCode: "10001",
            isDefault: true,
          },
        ],
      },
    };
  },

  async checkAuth(): Promise<{ isAuthenticated: boolean; user?: User }> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Simulate checking authentication (randomly return true/false for demo)
    const isAuthenticated = Math.random() > 0.3;

    if (isAuthenticated) {
      return {
        isAuthenticated: true,
        user: {
          id: "1",
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+1 (555) 123-4567",
          avatar: "/diverse-user-avatars.png",
          isVerified: true,
          createdAt: "2024-01-01T00:00:00Z",
          addresses: [],
        },
      };
    }

    return { isAuthenticated: false };
  },

  async logout(): Promise<{ success: boolean }> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { success: true };
  },

  // Enhanced Product API
  async getProductDetails(id: string): Promise<
    | (Product & {
        images: string[];
        specifications: Record<string, string>;
        reviews: Array<{
          id: string;
          userName: string;
          rating: number;
          comment: string;
          date: string;
        }>;
      })
    | null
  > {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const product = DUMMY_PRODUCTS.find((p) => p.id === id);
    if (!product) return null;

    return {
      ...product,
      images: [product.image, `/product-${id}-2.jpg`, `/product-${id}-3.jpg`],
      specifications: {
        Origin: "Local Farm",
        Organic: "Yes",
        Storage: "Refrigerate",
        "Shelf Life": "7 days",
      },
      reviews: [
        {
          id: "1",
          userName: "Sarah M.",
          rating: 5,
          comment: "Excellent quality and freshness!",
          date: "2024-01-15",
        },
        {
          id: "2",
          userName: "Mike R.",
          rating: 4,
          comment: "Good value for money",
          date: "2024-01-10",
        },
      ],
    };
  },

  // Offers API
  async getActiveOffers(): Promise<Offer[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return DUMMY_OFFERS.filter((offer) => offer.isActive);
  },

  async getOfferById(id: string): Promise<Offer | null> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return DUMMY_OFFERS.find((offer) => offer.id === id) || null;
  },

  async getProductsWithOffers(params?: {
    category?: string;
    search?: string;
    featured?: boolean;
    onSale?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ products: ProductWithOffer[]; total: number }> {
    await new Promise((resolve) => setTimeout(resolve, 400));

    let filteredProducts = [...DUMMY_PRODUCTS];

    if (params?.category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === params.category
      );
    }

    if (params?.search) {
      const searchTerm = params.search.toLowerCase();
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.description?.toLowerCase().includes(searchTerm) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (params?.featured) {
      filteredProducts = filteredProducts.filter((p) => p.isFeatured);
    }

    if (params?.onSale) {
      filteredProducts = filteredProducts.filter((p) => p.isOnSale);
    }

    // Apply offers to products
    const productsWithOffers: ProductWithOffer[] = filteredProducts.map(
      (product) => {
        const applicableOffer = DUMMY_OFFERS.find(
          (offer) =>
            offer.isActive &&
            (offer.applicableProducts?.includes(product.id) ||
              offer.applicableCategories?.includes(product.category))
        );

        let finalPrice = product.price;
        let savings = 0;

        if (applicableOffer) {
          if (applicableOffer.type === "percentage") {
            savings = (product.price * applicableOffer.value) / 100;
            finalPrice = product.price - savings;
          } else if (applicableOffer.type === "fixed_amount") {
            savings = Math.min(applicableOffer.value, product.price);
            finalPrice = product.price - savings;
          } else if (applicableOffer.type === "buy_one_get_one") {
            savings = product.price * 0.5; // 50% off for BOGO
            finalPrice = product.price * 0.5;
          }
        }

        return {
          ...product,
          offer: applicableOffer,
          finalPrice: Math.max(finalPrice, 0),
          savings: savings > 0 ? savings : undefined,
        };
      }
    );

    const total = productsWithOffers.length;
    const offset = params?.offset || 0;
    const limit = params?.limit || 20;

    const products = productsWithOffers.slice(offset, offset + limit);

    return { products, total };
  },

  async applyOffer(
    productId: string,
    offerId: string
  ): Promise<{
    success: boolean;
    finalPrice: number;
    savings: number;
    message: string;
  }> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const product = DUMMY_PRODUCTS.find((p) => p.id === productId);
    const offer = DUMMY_OFFERS.find((o) => o.id === offerId);

    if (!product || !offer) {
      return {
        success: false,
        finalPrice: product?.price || 0,
        savings: 0,
        message: "Product or offer not found",
      };
    }

    if (!offer.isActive) {
      return {
        success: false,
        finalPrice: product.price,
        savings: 0,
        message: "Offer is no longer active",
      };
    }

    let finalPrice = product.price;
    let savings = 0;

    if (offer.type === "percentage") {
      savings = (product.price * offer.value) / 100;
      finalPrice = product.price - savings;
    } else if (offer.type === "fixed_amount") {
      savings = Math.min(offer.value, product.price);
      finalPrice = product.price - savings;
    }

    return {
      success: true,
      finalPrice: Math.max(finalPrice, 0),
      savings,
      message: `${offer.title} applied successfully!`,
    };
  },
};
