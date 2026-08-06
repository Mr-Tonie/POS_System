import type { Product, Sale, StockMovement } from "../types";

// Grocery-focused products
export const PRODUCTS: Product[] = [
  // Produce Section
  { id: 1, name: "Organic Bananas", category: "Produce", price: 0.99, stock: 45, barcode: "8901234567890", sku: "PRO-BAN-001", isWeightBased: true, unit: "kg", reorderPoint: 20, supplier: "Fresh Farms" },
  { id: 2, name: "Red Apples", category: "Produce", price: 1.29, stock: 38, barcode: "8901234567891", sku: "PRO-APP-002", isWeightBased: true, unit: "kg", reorderPoint: 15, supplier: "Fresh Farms" },
  { id: 3, name: "Fresh Spinach (200g)", category: "Produce", price: 2.49, stock: 22, barcode: "8901234567892", sku: "PRO-SPI-003", reorderPoint: 10, supplier: "Green Valley" },
  { id: 4, name: "Tomatoes", category: "Produce", price: 1.99, stock: 30, barcode: "8901234567893", sku: "PRO-TOM-004", isWeightBased: true, unit: "kg", reorderPoint: 12, supplier: "Fresh Farms" },
  
  // Dairy Section
  { id: 5, name: "Fresh Milk (1L)", category: "Dairy", price: 1.29, stock: 32, barcode: "8901234567894", sku: "DAI-MLK-005", expiryDate: "2026-06-15", reorderPoint: 15, supplier: "DairyBest" },
  { id: 6, name: "Greek Yogurt (500g)", category: "Dairy", price: 3.99, stock: 18, barcode: "8901234567895", sku: "DAI-YOG-006", expiryDate: "2026-06-12", reorderPoint: 8, supplier: "DairyBest" },
  { id: 7, name: "Cheddar Cheese (250g)", category: "Dairy", price: 4.49, stock: 15, barcode: "8901234567896", sku: "DAI-CHE-007", expiryDate: "2026-06-20", reorderPoint: 10, supplier: "Cheese Co" },
  { id: 8, name: "Free-Range Eggs (12pk)", category: "Dairy", price: 4.99, stock: 24, barcode: "8901234567897", sku: "DAI-EGG-008", expiryDate: "2026-06-18", reorderPoint: 12, supplier: "Fresh Farms" },
  
  // Meat Section
  { id: 9, name: "Chicken Breast (1kg)", category: "Meat", price: 8.99, stock: 12, barcode: "8901234567898", sku: "MEA-CHK-009", isWeightBased: true, unit: "kg", expiryDate: "2026-06-10", reorderPoint: 10, supplier: "Quality Meats" },
  { id: 10, name: "Ground Beef (500g)", category: "Meat", price: 5.99, stock: 8, barcode: "8901234567899", sku: "MEA-BEE-010", expiryDate: "2026-06-09", reorderPoint: 8, supplier: "Quality Meats" },
  { id: 11, name: "Pork Chops (4pcs)", category: "Meat", price: 7.49, stock: 6, barcode: "8901234567900", sku: "MEA-PRK-011", expiryDate: "2026-06-11", reorderPoint: 6, supplier: "Quality Meats" },
  
  // Bakery Section
  { id: 12, name: "Sourdough Bread", category: "Bakery", price: 3.49, stock: 8, barcode: "8901234567901", sku: "BAK-BRD-012", expiryDate: "2026-06-05", reorderPoint: 6, supplier: "Local Bakery" },
  { id: 13, name: "Croissant (4pk)", category: "Bakery", price: 4.99, stock: 12, barcode: "8901234567902", sku: "BAK-CRO-013", expiryDate: "2026-06-06", reorderPoint: 8, supplier: "Local Bakery" },
  { id: 14, name: "Whole Wheat Bread", category: "Bakery", price: 2.99, stock: 10, barcode: "8901234567903", sku: "BAK-WWB-014", expiryDate: "2026-06-05", reorderPoint: 8, supplier: "Local Bakery" },
  
  // Beverages Section
  { id: 15, name: "Coca-Cola (2L)", category: "Beverages", price: 2.49, stock: 52, barcode: "8901234567904", sku: "BEV-COK-015", reorderPoint: 20, supplier: "BevCo" },
  { id: 16, name: "Orange Juice (1L)", category: "Beverages", price: 3.99, stock: 25, barcode: "8901234567905", sku: "BEV-OJ-016", expiryDate: "2026-06-20", reorderPoint: 12, supplier: "JuiceCo" },
  { id: 17, name: "Mineral Water (1.5L)", category: "Beverages", price: 1.29, stock: 80, barcode: "8901234567906", sku: "BEV-WTR-017", reorderPoint: 30, supplier: "BevCo" },
  
  // Snacks Section
  { id: 18, name: "Lays Classic Chips (150g)", category: "Snacks", price: 3.99, stock: 24, barcode: "8901234567907", sku: "SNK-LAY-018", reorderPoint: 12, supplier: "SnackCorp" },
  { id: 19, name: "Oreo Cookies (300g)", category: "Snacks", price: 4.49, stock: 18, barcode: "8901234567908", sku: "SNK-ORE-019", reorderPoint: 10, supplier: "SnackCorp" },
  { id: 20, name: "Mixed Nuts (200g)", category: "Snacks", price: 5.99, stock: 15, barcode: "8901234567909", sku: "SNK-NUT-020", reorderPoint: 8, supplier: "HealthySnacks" },
  
  // Household Section
  { id: 21, name: "Toilet Paper (12 rolls)", category: "Household", price: 12.99, stock: 5, barcode: "8901234567910", sku: "HOU-TP-021", reorderPoint: 8, supplier: "HomeSupplies" },
  { id: 22, name: "Dish Soap (500ml)", category: "Household", price: 3.49, stock: 20, barcode: "8901234567911", sku: "HOU-DSH-022", reorderPoint: 10, supplier: "HomeSupplies" },
  { id: 23, name: "Laundry Detergent (2L)", category: "Household", price: 8.99, stock: 12, barcode: "8901234567912", sku: "HOU-LND-023", reorderPoint: 6, supplier: "HomeSupplies" },
  
  // Frozen Foods Section
  { id: 24, name: "Frozen Peas (1kg)", category: "Frozen", price: 2.99, stock: 30, barcode: "8901234567913", sku: "FRZ-PEA-024", reorderPoint: 15, supplier: "FrozenDirect" },
  { id: 25, name: "Ice Cream (1L)", category: "Frozen", price: 5.99, stock: 18, barcode: "8901234567914", sku: "FRZ-ICE-025", expiryDate: "2026-08-01", reorderPoint: 10, supplier: "FrozenDirect" },
];

// Grocery Categories
export const CATEGORIES = ["All", "Produce", "Dairy", "Meat", "Bakery", "Beverages", "Snacks", "Household", "Frozen"];

// Sales data (updated with grocery items)
export const SALES: Sale[] = [
  { id: "1", receipt: "RCP-20260115-001", cashier: "Sarah M.", items: 3, total: 47.48, method: "Cash", date: "2026-01-15", time: "09:14" },
  { id: "2", receipt: "RCP-20260115-002", cashier: "James K.", items: 5, total: 24.99, method: "Card", date: "2026-01-15", time: "09:38" },
  { id: "3", receipt: "RCP-20260115-003", cashier: "Sarah M.", items: 8, total: 103.45, method: "Mobile", date: "2026-01-15", time: "10:02" },
  { id: "4", receipt: "RCP-20260115-004", cashier: "James K.", items: 4, total: 19.49, method: "Cash", date: "2026-01-15", time: "10:55" },
  { id: "5", receipt: "RCP-20260115-005", cashier: "Sarah M.", items: 6, total: 88.97, method: "Card", date: "2026-01-15", time: "11:30" },
];

// Stock movements
export const STOCK_MOVEMENTS: StockMovement[] = [
  { product: "Organic Bananas", type: "Restock", qty: "+50", date: "Jan 14, 14:30" },
  { product: "Chicken Breast", type: "Sale", qty: "-3", date: "Jan 14, 11:15" },
  { product: "Sourdough Bread", type: "Adjustment", qty: "-2", date: "Jan 13, 09:40" },
  { product: "Free-Range Eggs", type: "Sale", qty: "-4", date: "Jan 13, 16:05" },
];

// Revenue data
export const REVENUE_DATA = [
  { day: "Mon", sales: 2847 }, { day: "Tue", sales: 3120 }, { day: "Wed", sales: 3560 },
  { day: "Thu", sales: 4010 }, { day: "Fri", sales: 5280 }, { day: "Sat", sales: 6450 }, { day: "Sun", sales: 5890 },
];

// Weekly data
export const WEEKLY_DATA = [
  { week: "W1", revenue: 28470 }, { week: "W2", revenue: 31250 },
  { week: "W3", revenue: 35890 }, { week: "W4", revenue: 40120 },
];

// Category data for charts
export const CATEGORY_DATA = [
  { name: "Produce", value: 28, color: "#10b981" },
  { name: "Dairy", value: 18, color: "#3b82f6" },
  { name: "Meat", value: 22, color: "#ef4444" },
  { name: "Bakery", value: 12, color: "#f59e0b" },
  { name: "Beverages", value: 12, color: "#8b5cf6" },
  { name: "Snacks", value: 8, color: "#ec4899" },
];

export const TODAY = "2026-01-15";