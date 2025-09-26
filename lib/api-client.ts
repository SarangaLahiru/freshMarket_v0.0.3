import { getStoredToken, setStoredAuth } from "./auth-storage";

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
  user?: AuthUser;
  token?: string;
  otpId?: string;
}

export interface AuthUser {
  id: string;
  organizationId?: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  isVerified: boolean;
  roles: string[];
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";
const TENANT_ID = (process.env.NEXT_PUBLIC_TENANT_ID || "").trim();

function mustTenant(): string {
  if (!TENANT_ID) {
    throw new Error(
      "Missing NEXT_PUBLIC_TENANT_ID. Set it in .env for tenant-scoped requests."
    );
  }
  return TENANT_ID;
}

class ApiClient {
  private baseUrl = BASE_URL;
  private authToken: string | null = getStoredToken();

  // ---------------- internal request helper ----------------
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    // when true, we will attach X-Tenant-Id from env
    needsTenant: boolean
  ): Promise<ApiResponse<T>> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as any),
    };

    // attach JWT if present
    if (this.authToken) headers.Authorization = `Bearer ${this.authToken}`;

    // attach X-Tenant-Id for tenant-scoped routes
    if (needsTenant) {
      headers["X-Tenant-Id"] = mustTenant();
    }

    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return {
          success: false,
          message: (data && data.message) || `HTTP ${res.status}`,
          error: (data && (data.error || data.message)) || "Unknown error",
        };
      }
      return (data ?? { success: true, message: "OK" }) as ApiResponse<T>;
    } catch (err) {
      return {
        success: false,
        message: "Network error occurred",
        error: err instanceof Error ? err.message : "Unknown error",
      };
    }
  }

  // ---------------- token helpers ----------------
  setToken(token: string | null) {
    this.authToken = token;
    setStoredAuth(token, null);
  }

  // ---------------- Auth (map to your routes) ----------------
  // /api/auth/login        -> NO tenant
  async login(email: string, password: string) {
    const r = await this.request<AuthUser>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ email, password }) },
      false
    );
    if (r.success && r.token) this.setToken(r.token);
    return r;
  }

  // /api/auth/logout       -> NO tenant
  async logout() {
    try {
      await this.request("/auth/logout", { method: "POST" }, false);
    } finally {
      this.setToken(null);
    }
  }

  // /api/auth/otp/send     -> HAS tenant (ValidateTenant)
  async sendOTP(email: string, phone?: string) {
    return this.request(
      "/auth/otp/send",
      { method: "POST", body: JSON.stringify({ email, phone }) },
      true
    );
  }

  // /api/auth/otp/verify   -> NO tenant
  async verifyOTP(otpId: string, otp: string) {
    return this.request(
      "/auth/otp/verify",
      { method: "POST", body: JSON.stringify({ otpId, otp }) },
      false
    );
  }

  // /api/auth/register     -> HAS tenant (ValidateTenant)
  async register(userData: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    // organizationId?: string; // not needed on FE when tenant is env-locked
  }) {
    const r = await this.request<AuthUser>(
      "/auth/register",
      { method: "POST", body: JSON.stringify(userData) },
      true
    );
    if (r.success && r.token) this.setToken(r.token);
    return r;
  }

  // /api/auth/me           -> NO tenant (protected by auth only)
  async me() {
    return this.request<AuthUser>("/auth/me", { method: "GET" }, false);
  }

  // /api/auth/refresh      -> NO tenant
  async refreshToken() {
    const r = await this.request<AuthUser>(
      "/auth/refresh",
      { method: "POST" },
      false
    );
    if (r.success && r.token) this.setToken(r.token);
    return r;
  }

  // ---------------- Tenant-scoped API group (/api + ValidateTenant) ----------------
  // Products
  async getProducts(params?: {
    category?: string;
    search?: string;
    featured?: boolean;
    onSale?: boolean;
    limit?: number;
    offset?: number;
  }) {
    const sp = new URLSearchParams();
    if (params?.category) sp.set("category", params.category);
    if (params?.search) sp.set("search", params.search);
    if (params?.featured) sp.set("featured", "true");
    if (params?.onSale) sp.set("onSale", "true");
    if (params?.limit) sp.set("limit", String(params.limit));
    if (params?.offset) sp.set("offset", String(params.offset));
    return this.request(
      `/products${sp.toString() ? `?${sp.toString()}` : ""}`,
      { method: "GET" },
      true
    );
  }

  async getProduct(id: string) {
    return this.request(`/products/${id}`, { method: "GET" }, true);
  }

  async getFeaturedProducts() {
    return this.request("/products/featured", { method: "GET" }, true);
  }

  async getFlashSaleProducts() {
    return this.request("/products/flash-sale", { method: "GET" }, true);
  }

  // Categories
  async getCategories() {
    return this.request("/categories", { method: "GET" }, true);
  }

  async getCategoryProducts(categoryId: string) {
    return this.request(`/categories/${categoryId}`, { method: "GET" }, true);
  }

  // Cart (also has auth middleware on BE, but still needs tenant)
  async getCart() {
    return this.request("/cart", { method: "GET" }, true);
  }

  async addToCart(productId: string, quantity: number) {
    return this.request(
      "/cart",
      { method: "POST", body: JSON.stringify({ productId, quantity }) },
      true
    );
  }

  async updateCartItem(itemId: string, quantity: number) {
    return this.request(
      "/cart",
      { method: "PUT", body: JSON.stringify({ itemId, quantity }) },
      true
    );
  }

  async removeFromCart(itemId: string) {
    return this.request(`/cart?itemId=${itemId}`, { method: "DELETE" }, true);
  }

  // Offers
  async getOffers() {
    return this.request("/offers", { method: "GET" }, true);
  }

  // Banners
  async getBanners() {
    return this.request("/banners", { method: "GET" }, true);
  }

  // Reviews
  async getProductReviews(productId: string) {
    return this.request(`/products/${productId}/reviews`, { method: "GET" }, true);
  }

  async addProductReview(productId: string, rating: number, comment?: string) {
    return this.request(
      `/products/${productId}/reviews`,
      { method: "POST", body: JSON.stringify({ rating, comment }) },
      true
    );
  }
}

export const apiClient = new ApiClient();
