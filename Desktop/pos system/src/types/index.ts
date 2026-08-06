//src/ types/index.ts
export type Role = "super_admin" | "admin" | "cashier";

export type AdminPage =
  | "dashboard"
  | "stock"
  | "sales"
  | "reports"
  | "users"
  | "cashier"
  | "settings";

export type CashierPage = "home" | "pos";

export type AppState =
  | { screen: "login" }
  | { screen: "admin"; page: AdminPage }
  | { screen: "cashier"; page: CashierPage };

export interface Product {  
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  barcode: string;
  sku: string;
  isWeightBased?: boolean;
  unit?: "kg" | "g" | "L" | "mL" | "each" | "dozen";
  expiryDate?: string;
  reorderPoint?: number;
  supplier?: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export interface Sale {
  id: string;
  receipt: string;
  cashier: string;
  cashierId?: string;
  items: number;
  total: number;
  method: string;
  date: string;
  time: string;
}

export interface StockMovement {
  product: string;
  type: "Restock" | "Sale" | "Adjustment";
  qty: string;
  date: string;
}

export interface Cashier {
  id: string;
  name: string;
  email: string;
  pin: string;
  isActive: boolean;
  shiftStart?: Date;
  shiftEnd?: Date;
  shiftSales: number;
  transactionCount: number;
  lastActive?: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}