import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Package,
  CheckCircle,
  AlertTriangle,
  Filter,
  ChevronDown,
  Grid,
  List,
  Download,
  History,
  PackagePlus,
  PackageMinus,
  DollarSign,
  X,
  Minus
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Modal } from "../../components/ui/Modal";
import { PRODUCTS, STOCK_MOVEMENTS } from "../../constants/data";
import type { Product } from "../../types";

// Categories for filtering
const CATEGORIES = [
  "All",
  "Accessories",
  "Peripherals",
  "Cables",
  "Storage",
  "Consumables"
];

// Units for products
const UNITS = ["each", "kg", "g", "L", "mL", "dozen"];

export function AdminStock() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editModal, setEditModal] = useState<Product | null>(null);
  const [addModal, setAddModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState<Product | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [showFilters, setShowFilters] = useState(false);
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
  const [showHistoryModal, setShowHistoryModal] = useState<Product | null>(
    null
  );

  // Form state for add/edit
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    category: "Accessories",
    price: 0,
    stock: 0,
    barcode: "",
    sku: "",
    unit: "each",
    reorderPoint: 10,
    supplier: ""
  });

  // Filter products
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS;

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.barcode.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (lowStockOnly) {
      filtered = filtered.filter((p) => p.stock <= (p.reorderPoint || 10));
    }

    return filtered;
  }, [search, selectedCategory, lowStockOnly]);

  // Calculate inventory stats
  const inventoryStats = useMemo(() => {
    const totalProducts = PRODUCTS.length;
    const lowStockItems = PRODUCTS.filter(
      (p) => p.stock <= (p.reorderPoint || 10)
    ).length;
    const outOfStock = PRODUCTS.filter((p) => p.stock === 0).length;
    const totalValue = PRODUCTS.reduce((sum, p) => sum + p.price * p.stock, 0);

    return { totalProducts, lowStockItems, outOfStock, totalValue };
  }, []);

  // Get stock movements for a product
  const getStockMovements = (productName: string) => {
    return STOCK_MOVEMENTS.filter((m) => m.product === productName).slice(
      0,
      10
    );
  };

  const showToastMessage = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddProduct = () => {
    if (!formData.name || !formData.price || formData.price <= 0) {
      showToastMessage("Please fill in all required fields", "error");
      return;
    }
    showToastMessage(`Product "${formData.name}" added to stock!`, "success");
    setAddModal(false);
    setFormData({
      name: "",
      category: "Accessories",
      price: 0,
      stock: 0,
      barcode: "",
      sku: "",
      unit: "each",
      reorderPoint: 10,
      supplier: ""
    });
  };

  const handleUpdateProduct = () => {
    if (!editModal) return;
    showToastMessage(`Stock updated for "${editModal.name}"`, "success");
    setEditModal(null);
  };

  const handleDeleteProduct = () => {
    if (!deleteModal) return;
    showToastMessage(
      `Product "${deleteModal.name}" removed from stock`,
      "success"
    );
    setDeleteModal(null);
  };

  const handleBulkDelete = () => {
    if (selectedProducts.length === 0) return;
    showToastMessage(
      `${selectedProducts.length} products removed from stock`,
      "success"
    );
    setSelectedProducts([]);
  };

  const handleExport = () => {
    const headers = [
      "Name",
      "Category",
      "Price",
      "Stock",
      "Barcode",
      "SKU",
      "Unit",
      "Supplier"
    ];
    const csvData = filteredProducts.map((p) => [
      p.name,
      p.category,
      p.price,
      p.stock,
      p.barcode,
      p.sku,
      p.unit || "each",
      p.supplier || ""
    ]);

    const csv = [headers, ...csvData].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inventory_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToastMessage("Inventory exported successfully!", "success");
  };

  const toggleProductSelection = (productId: number) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleAllProducts = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  const getStockStatus = (stock: number, reorderPoint: number = 10) => {
    if (stock === 0) return { variant: "danger", label: "Out of Stock" };
    if (stock <= 4) return { variant: "danger", label: "Critical" };
    if (stock <= reorderPoint)
      return { variant: "warning", label: "Low Stock" };
    return { variant: "success", label: "In Stock" };
  };

  return (
    <div className="space-y-5 p-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2">
          <div
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg shadow-lg ${
              toast.type === "success"
                ? "bg-emerald-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle size={16} />
            ) : (
              <AlertTriangle size={16} />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Stock & Inventory
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage products, track stock levels, and monitor inventory
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download size={14} className="mr-1" /> Export
          </Button>
          <Button variant="primary" onClick={() => setAddModal(true)}>
            <Plus size={15} className="mr-1" /> Add Product
          </Button>
        </div>
      </div>

      {/* Inventory Health Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-3 text-center">
          <Package size={16} className="mx-auto text-blue-500 mb-1" />
          <p className="text-xl font-bold text-foreground">
            {inventoryStats.totalProducts}
          </p>
          <p className="text-xs text-muted-foreground">Total Products</p>
        </Card>
        <Card className="p-3 text-center">
          <AlertTriangle size={16} className="mx-auto text-amber-500 mb-1" />
          <p className="text-xl font-bold text-amber-600">
            {inventoryStats.lowStockItems}
          </p>
          <p className="text-xs text-muted-foreground">Low Stock</p>
        </Card>
        <Card className="p-3 text-center">
          <PackageMinus size={16} className="mx-auto text-red-500 mb-1" />
          <p className="text-xl font-bold text-red-600">
            {inventoryStats.outOfStock}
          </p>
          <p className="text-xs text-muted-foreground">Out of Stock</p>
        </Card>
        <Card className="p-3 text-center">
          <DollarSign size={16} className="mx-auto text-emerald-500 mb-1" />
          <p className="text-xl font-bold text-foreground">
            ${inventoryStats.totalValue.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">Inventory Value</p>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search by name, barcode, or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              autoFocus
            />
          </div>

          <div className="relative min-w-[180px]">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none px-4 py-2 pr-10 text-sm bg-background border border-border rounded-lg cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          </div>

          <Button
            variant={showFilters ? "primary" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={14} className="mr-1" /> Filters
          </Button>

          <div className="flex gap-1 p-1 bg-muted/30 rounded-lg">
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-background shadow-sm" : "hover:bg-muted/50"}`}
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-background shadow-sm" : "hover:bg-muted/50"}`}
            >
              <Grid size={16} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-border">
            <label className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={lowStockOnly}
                onChange={(e) => setLowStockOnly(e.target.checked)}
                className="rounded border-border"
              />
              <span className="text-sm">Show Low Stock Only</span>
            </label>
          </div>
        )}
      </Card>

      {/* Bulk Actions Bar */}
      {selectedProducts.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-card border border-border rounded-lg shadow-lg p-3 flex items-center gap-4">
            <span className="text-sm font-medium">
              {selectedProducts.length} selected
            </span>
            <Button size="sm" variant="danger" onClick={handleBulkDelete}>
              <Trash2 size={14} className="mr-1" /> Delete
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setSelectedProducts([])}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Stock Table View */}
      {viewMode === "table" ? (
        <Card>
          <div
            className="overflow-x-auto"
            style={{ maxHeight: "calc(100vh - 480px)", overflowY: "auto" }}
          >
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card z-10 shadow-sm">
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-5 py-3 w-10">
                    <input
                      type="checkbox"
                      onChange={toggleAllProducts}
                      checked={
                        selectedProducts.length === filteredProducts.length &&
                        filteredProducts.length > 0
                      }
                      className="rounded border-border"
                    />
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    Product
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    Category
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    SKU
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    Price
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    Stock
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const stockStatus = getStockStatus(
                    product.stock,
                    product.reorderPoint
                  );
                  return (
                    <tr
                      key={product.id}
                      className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                    >
                      <td className="px-5 py-3">
                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(product.id)}
                          onChange={() => toggleProductSelection(product.id)}
                          className="rounded border-border"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                            <Package
                              size={14}
                              className="text-muted-foreground"
                            />
                          </div>
                          <span className="font-medium text-foreground">
                            {product.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <Badge variant="default">{product.category}</Badge>
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                        {product.sku}
                      </td>
                      <td className="px-5 py-3 font-semibold text-foreground">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Badge variant={stockStatus.variant as any}>
                            {product.stock} units
                          </Badge>
                          {stockStatus.variant !== "success" && (
                            <span className="text-xs text-amber-600">
                              {stockStatus.label}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => setShowHistoryModal(product)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-colors"
                            title="View stock history"
                          >
                            <History size={13} />
                          </button>
                          <button
                            onClick={() => setEditModal(product)}
                            className="p-1.5 rounded-lg hover:bg-emerald-50 text-muted-foreground hover:text-emerald-600 transition-colors"
                            title="Edit product"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => setDeleteModal(product)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors"
                            title="Delete product"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <Package
                size={48}
                className="mx-auto text-muted-foreground mb-3"
              />
              <p className="text-muted-foreground">
                No products found matching your criteria
              </p>
            </div>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => {
            const stockStatus = getStockStatus(
              product.stock,
              product.reorderPoint
            );
            return (
              <Card
                key={product.id}
                className="p-4 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Package size={18} className="text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {product.sku}
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => toggleProductSelection(product.id)}
                    className="rounded border-border"
                  />
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Category:</span>
                    <Badge variant="default">{product.category}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="font-semibold text-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stock:</span>
                    <Badge variant={stockStatus.variant as any}>
                      {product.stock} left
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setShowHistoryModal(product)}
                  >
                    <History size={12} className="mr-1" /> History
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setEditModal(product)}
                  >
                    <Edit2 size={12} className="mr-1" /> Edit
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Edit Product & Stock Modal */}
      <Modal
        open={!!editModal}
        onClose={() => setEditModal(null)}
        title={`Edit Stock - ${editModal?.name}`}
      >
        {editModal && (
          <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Product Name
                </label>
                <Input defaultValue={editModal.name} />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Category
                </label>
                <select
                  defaultValue={editModal.category}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Unit Type
                </label>
                <select
                  defaultValue={editModal.unit || "each"}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  {UNITS.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Price ($)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  defaultValue={editModal.price}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Current Stock
                </label>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                    <Minus size={14} />
                  </Button>
                  <Input
                    type="number"
                    defaultValue={editModal.stock}
                    className="text-center"
                  />
                  <Button variant="outline" size="sm" className="w-10 h-10 p-0">
                    <Plus size={14} />
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Reorder Point
                </label>
                <Input
                  type="number"
                  defaultValue={editModal.reorderPoint || 10}
                />
              </div>

              <div className="col-span-2">
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Barcode
                </label>
                <Input defaultValue={editModal.barcode} />
              </div>

              <div className="col-span-2">
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Supplier
                </label>
                <Input
                  defaultValue={editModal.supplier || ""}
                  placeholder="Supplier name"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleUpdateProduct}
              >
                Update Stock
              </Button>
              <Button variant="outline" onClick={() => setEditModal(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Stock History Modal */}
      <Modal
        open={!!showHistoryModal}
        onClose={() => setShowHistoryModal(null)}
        title={`Stock History - ${showHistoryModal?.name}`}
      >
        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {getStockMovements(showHistoryModal?.name || "").map(
            (movement, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/20"
              >
                <div className="flex items-center gap-3">
                  {movement.type === "Restock" ? (
                    <PackagePlus size={16} className="text-emerald-500" />
                  ) : movement.type === "Sale" ? (
                    <PackageMinus size={16} className="text-red-500" />
                  ) : (
                    <History size={16} className="text-amber-500" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {movement.type}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {movement.date}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    movement.type === "Restock"
                      ? "success"
                      : movement.type === "Sale"
                        ? "danger"
                        : "warning"
                  }
                >
                  {movement.qty}
                </Badge>
              </div>
            )
          )}
          {getStockMovements(showHistoryModal?.name || "").length === 0 && (
            <div className="text-center py-8">
              <History
                size={32}
                className="mx-auto text-muted-foreground mb-2"
              />
              <p className="text-sm text-muted-foreground">
                No stock movement history for this product
              </p>
            </div>
          )}
        </div>
      </Modal>

      {/* Add Product Modal */}
      <Modal
        open={addModal}
        onClose={() => setAddModal(false)}
        title="Add New Product to Stock"
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Product Name *
              </label>
              <Input
                placeholder="e.g., Wireless Mouse"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Unit Type
              </label>
              <select
                value={formData.unit}
                onChange={(e) =>
                  setFormData({ ...formData, unit: e.target.value as any })
                }
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              >
                {UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Price ($) *
              </label>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: parseFloat(e.target.value)
                  })
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Initial Stock *
              </label>
              <Input
                type="number"
                placeholder="0"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({ ...formData, stock: parseInt(e.target.value) })
                }
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Reorder Point
              </label>
              <Input
                type="number"
                placeholder="10"
                value={formData.reorderPoint}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    reorderPoint: parseInt(e.target.value)
                  })
                }
              />
            </div>

            <div className="col-span-2">
              <label className="text-sm font-medium text-foreground block mb-1.5">
                SKU
              </label>
              <Input
                placeholder="Unique product code"
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
              />
            </div>

            <div className="col-span-2">
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Barcode
              </label>
              <Input
                placeholder="Scan or type barcode"
                value={formData.barcode}
                onChange={(e) =>
                  setFormData({ ...formData, barcode: e.target.value })
                }
              />
            </div>

            <div className="col-span-2">
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Supplier
              </label>
              <Input
                placeholder="Supplier name"
                value={formData.supplier}
                onChange={(e) =>
                  setFormData({ ...formData, supplier: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleAddProduct}
            >
              Add to Stock
            </Button>
            <Button variant="outline" onClick={() => setAddModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Remove from Stock"
      >
        {deleteModal && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <AlertTriangle size={24} className="text-red-500" />
              <div>
                <p className="font-medium text-foreground">
                  Remove from inventory?
                </p>
                <p className="text-sm text-muted-foreground">
                  This will permanently delete "{deleteModal.name}" from your
                  stock catalog.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="danger"
                className="flex-1"
                onClick={handleDeleteProduct}
              >
                Remove from Stock
              </Button>
              <Button variant="outline" onClick={() => setDeleteModal(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
