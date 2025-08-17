import { type User, type InsertUser, type Product, type InsertProduct, type CartItem, type InsertCartItem, type Review, type InsertReview, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Cart methods
  getCartItems(userId?: string): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(userId?: string): Promise<boolean>;

  // Review methods
  getReviews(productId?: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;

  // Newsletter methods
  subscribeNewsletter(subscription: InsertNewsletter): Promise<Newsletter>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private reviews: Map<string, Review>;
  private newsletters: Map<string, Newsletter>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.reviews = new Map();
    this.newsletters = new Map();
    
    // Initialize with sample products
    this.initializeProducts();
    this.initializeReviews();
  }

  private initializeProducts() {
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "TrailTherm ColdKeeping Cup 750ml",
        description: "Premium cold-keeping tumbler with straw. Advanced insulation technology with 750ml capacity.",
        price: "35.00",
        image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Tumblers",
        capacity: "750ml",
        features: ["Advanced insulation", "Includes straw", "Handle design", "BPA-free"],
        inStock: true,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "TrailTherm Adventure Bottle 1000ml",
        description: "Ultimate adventure companion. Double-wall vacuum insulation. 1000ml capacity for long journeys.",
        price: "45.00",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Bottles",
        capacity: "1000ml",
        features: ["Double-wall vacuum", "Adventure ready", "Leak-proof", "Temperature retention"],
        inStock: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "TrailTherm Urban Commuter 500ml",
        description: "Perfect for daily commutes. Sleek design with leak-proof construction. 500ml compact size.",
        price: "28.00",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Bottles",
        capacity: "500ml",
        features: ["Compact design", "Leak-proof", "Urban style", "Easy grip"],
        inStock: true,
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "TrailTherm Kids Adventure 350ml",
        description: "Safe and fun for young adventurers. BPA-free materials. Easy-grip design. 350ml perfect size.",
        price: "22.00",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Kids",
        capacity: "350ml",
        features: ["BPA-free", "Easy grip", "Kid-safe", "Colorful design"],
        inStock: true,
        createdAt: new Date(),
      },
      {
        id: "5",
        name: "TrailTherm Premium Collection 750ml",
        description: "Luxury materials meet performance. Premium finishes. Extended temperature retention. 750ml.",
        price: "65.00",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Premium",
        capacity: "750ml",
        features: ["Premium materials", "Extended retention", "Luxury finish", "High performance"],
        inStock: true,
        createdAt: new Date(),
      },
      {
        id: "6",
        name: "TrailTherm Sport Edition 600ml",
        description: "Designed for athletes. Quick-flow cap. Non-slip grip. Optimal 600ml capacity for workouts.",
        price: "38.00",
        image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Sports",
        capacity: "600ml",
        features: ["Quick-flow cap", "Non-slip grip", "Athletic design", "Workout optimized"],
        inStock: true,
        createdAt: new Date(),
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  private initializeReviews() {
    const sampleReviews: Review[] = [
      {
        id: "1",
        productId: "1",
        customerName: "Sarah M.",
        rating: 5,
        comment: "Perfect for my daily hikes! Keeps my coffee hot for hours even in freezing temperatures. The build quality is outstanding.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b047?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        verified: true,
        createdAt: new Date(),
      },
      {
        id: "2",
        productId: "2",
        customerName: "Mike R.",
        rating: 5,
        comment: "I've used many bottles, but TrailTherm is in a league of its own. The design is sleek and it actually works as advertised!",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        verified: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        productId: "3",
        customerName: "Emma L.",
        rating: 5,
        comment: "Eco-friendly and durable! I love that I'm reducing plastic waste while having the best thermal bottle on the market.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        verified: true,
        createdAt: new Date(),
      },
    ];

    sampleReviews.forEach(review => {
      this.reviews.set(review.id, review);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.category === category
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      capacity: insertProduct.capacity || null,
      features: insertProduct.features || null,
      inStock: insertProduct.inStock ?? true,
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  // Cart methods
  async getCartItems(userId?: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(
      item => !userId || item.userId === userId
    );
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const item: CartItem = { 
      id,
      productId: insertItem.productId,
      quantity: insertItem.quantity || 1,
      userId: insertItem.userId || null,
      createdAt: new Date() 
    };
    this.cartItems.set(id, item);
    return item;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(userId?: string): Promise<boolean> {
    if (userId) {
      const items = Array.from(this.cartItems.entries());
      items.forEach(([id, item]) => {
        if (item.userId === userId) {
          this.cartItems.delete(id);
        }
      });
    } else {
      this.cartItems.clear();
    }
    return true;
  }

  // Review methods
  async getReviews(productId?: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(
      review => !productId || review.productId === productId
    );
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id,
      avatar: insertReview.avatar || null,
      verified: insertReview.verified ?? true,
      createdAt: new Date() 
    };
    this.reviews.set(id, review);
    return review;
  }

  // Newsletter methods
  async subscribeNewsletter(insertSubscription: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const subscription: Newsletter = { 
      ...insertSubscription, 
      id, 
      subscribedAt: new Date() 
    };
    this.newsletters.set(id, subscription);
    return subscription;
  }
}

export const storage = new MemStorage();
