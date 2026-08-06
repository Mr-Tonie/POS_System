import { useState, useEffect } from "react";
import {
  Search,
  X,
  Plus,
  Minus,
  CheckCircle,
  Printer,
  ChevronRight,
  Zap,
  ScanLine,
  ShoppingCart,
  Box,
  Banknote,
  CreditCard,
  Smartphone
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { PRODUCTS, CATEGORIES } from "../../constants/data";
import type { CartItem, Product } from "../../types";

interface POSScreenProps {
  onBack: () => void;
}

export function POSScreen({ onBack }: POSScreenProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [payMethod, setPayMethod] = useState<"cash" | "card" | "mobile">(
    "cash"
  );
  const [amountReceived, setAmountReceived] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const now = new Date();
  const [time, setTime] = useState(
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );

  // Calculate derived values FIRST before using them in useEffect
  const subtotal = cart.reduce((s, c) => s + c.product.price * c.qty, 0);
  const discAmt = Math.min(parseFloat(discount) || 0, subtotal);
  const tax = (subtotal - discAmt) * 0.08;
  const total = subtotal - discAmt + tax;
  const change = parseFloat(amountReceived) - total;

  useEffect(() => {
    const t = setInterval(
      () =>
        setTime(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
          })
        ),
      30000
    );
    return () => clearInterval(t);
  }, []);

  // Keyboard shortcuts - NOW total is defined
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "F1") {
        e.preventDefault();
        document.querySelector('input[placeholder*="Search"]')?.focus();
      }
      if (e.key === "F12" && cart.length > 0) {
        e.preventDefault();
        setPayMethod("cash");
        setAmountReceived(total.toString());
        setCheckoutOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cart.length, total]);

  const filtered = PRODUCTS.filter((p) => {
    const cat = activeCategory === "All" || p.category === activeCategory;
    const s =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode.includes(search);
    return cat && s;
  });

  const addToCart = (p: Product) =>
    setCart((prev) => {
      const ex = prev.find((c) => c.product.id === p.id);
      if (ex)
        return prev.map((c) =>
          c.product.id === p.id ? { ...c, qty: c.qty + 1 } : c
        );
      return [...prev, { product: p, qty: 1 }];
    });

  const updateQty = (id: number, delta: number) =>
    setCart((prev) =>
      prev
        .map((c) =>
          c.product.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c
        )
        .filter((c) => c.qty > 0)
    );

  const removeItem = (id: number) =>
    setCart((prev) => prev.filter((c) => c.product.id !== id));

  const handleDiscountChange = (value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) setDiscount("");
    else if (num < 0) setDiscount("0");
    else if (num > subtotal) setDiscount(subtotal.toString());
    else setDiscount(value);
  };

  const handleBarcodeScan = (barcode: string) => {
    const product = PRODUCTS.find((p) => p.barcode === barcode);
    if (product) {
      addToCart(product);
      setSearch("");
    }
  };

  const handlePayment = () => {
    if (cart.length === 0) {
      setError("Cart is empty");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (payMethod === "cash" && parseFloat(amountReceived) < total) {
      setError("Insufficient amount received");
      setTimeout(() => setError(null), 3000);
      return;
    }

    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutOpen(false);
      setReceiptOpen(true);
      setError(null);
    }, 500);
  };

  const resetSale = () => {
    setCart([]);
    setDiscount("");
    setAmountReceived("");
    setReceiptOpen(false);
    setError(null);
  };

  const payMethods = [
    ["cash", "Cash", <Banknote size={13} />],
    ["card", "Card", <CreditCard size={13} />],
    ["mobile", "Mobile", <Smartphone size={13} />]
  ] as const;

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Error Toast */}
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg animate-in slide-in-from-top-2">
          {error}
        </div>
      )}

      {/* Header */}
      <div className="bg-sidebar flex items-center gap-4 px-5 py-3 shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white text-xs font-medium transition-colors"
        >
          <ChevronRight size={14} className="rotate-180" /> Back
        </button>
        <div className="flex items-center gap-2 ml-1">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <Zap size={13} className="text-white" />
          </div>
          <span className="text-white font-bold text-sm">DotPOS</span>
        </div>
        <div className="h-4 w-px bg-white/10" />
        <span className="text-slate-400 text-xs">Cashier: Sarah M.</span>
        <div className="flex-1" />
        <span className="text-slate-300 font-mono text-sm font-semibold">
          {time}
        </span>
        <span className="text-slate-500 text-xs">
          {now.toLocaleDateString([], {
            weekday: "short",
            month: "short",
            day: "numeric"
          })}
        </span>
        {cart.length > 0 && (
          <Badge variant="success">{cart.length} in cart</Badge>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Products */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-border bg-background">
          <div className="flex gap-3 p-4 border-b border-border bg-card shrink-0">
            <div className="relative flex-1">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="search-input"
                className="pl-9"
                placeholder="Search products by name… (F1 to focus)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative w-44">
              <ScanLine
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                className="pl-9 font-mono"
                placeholder="Barcode…"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleBarcodeScan((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = "";
                  }
                }}
              />
            </div>
          </div>

          <div className="flex gap-2 px-4 py-3 overflow-x-auto border-b border-border bg-card shrink-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-slate-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addToCart(p)}
                  className="bg-card border border-border rounded-xl p-4 text-left hover:border-primary hover:shadow-md transition-all group active:scale-[0.97]"
                >
                  <div className="w-full h-14 bg-muted rounded-lg flex items-center justify-center mb-3 group-hover:bg-emerald-50 transition-colors">
                    <Box
                      size={20}
                      className="text-muted-foreground group-hover:text-primary transition-colors"
                    />
                  </div>
                  <p className="text-xs font-semibold text-foreground leading-tight mb-1 line-clamp-2">
                    {p.name}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-primary">
                      ${p.price.toFixed(2)}
                    </span>
                    <Badge variant={p.stock <= 10 ? "warning" : "success"}>
                      {p.stock}
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Cart */}
        <div className="w-80 xl:w-96 flex flex-col bg-card shrink-0">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="font-semibold text-foreground text-sm">
              Current Order
            </h3>
            <p className="text-xs text-muted-foreground font-mono">
              #{now.getTime().toString().slice(-6)}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-muted-foreground">
                <ShoppingCart size={32} className="opacity-20 mb-3" />
                <p className="text-sm">Cart is empty</p>
                <p className="text-xs mt-1 opacity-50">Tap a product to add</p>
              </div>
            ) : (
              cart.map((c) => (
                <div
                  key={c.product.id}
                  className="flex items-center gap-2 px-4 py-3 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {c.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ${c.product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQty(c.product.id, -1)}
                      className="w-6 h-6 rounded bg-muted hover:bg-slate-200 flex items-center justify-center transition-colors"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="w-6 text-center text-xs font-bold font-mono text-foreground">
                      {c.qty}
                    </span>
                    <button
                      onClick={() => updateQty(c.product.id, 1)}
                      className="w-6 h-6 rounded bg-primary text-white hover:bg-emerald-700 flex items-center justify-center transition-colors"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-foreground w-12 text-right">
                    ${(c.product.price * c.qty).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItem(c.product.id)}
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-border p-4 space-y-3 shrink-0">
            <Input
              placeholder="Discount amount ($)"
              value={discount}
              onChange={(e) => handleDiscountChange(e.target.value)}
              className="text-sm"
            />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discAmt > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-${discAmt.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-foreground border-t border-border pt-2">
                <span>TOTAL</span>
                <span className="text-primary text-base">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {payMethods.map(([m, l, ic]) => (
                <button
                  key={m}
                  onClick={() => setPayMethod(m)}
                  className={`flex flex-col items-center gap-1 py-2 rounded-xl border text-xs font-medium transition-all ${payMethod === m ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/60 hover:text-primary"}`}
                >
                  {ic}
                  {l}
                </button>
              ))}
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full justify-center"
              disabled={cart.length === 0}
              onClick={() => setCheckoutOpen(true)}
            >
              <CheckCircle size={17} /> Checkout · ${total.toFixed(2)}
            </Button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <Modal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title="Complete Payment"
        size="sm"
      >
        <div className="space-y-4">
          <div className="bg-muted/50 rounded-xl p-5 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Amount Due
            </p>
            <p className="text-4xl font-bold text-foreground">
              ${total.toFixed(2)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {payMethods.map(([m, l, ic]) => (
              <button
                key={m}
                onClick={() => setPayMethod(m)}
                className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all ${payMethod === m ? "bg-primary/10 text-primary border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
              >
                {ic}
                {l}
              </button>
            ))}
          </div>

          {payMethod === "cash" && (
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">
                  Amount Received
                </label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                  className="text-xl font-mono text-center"
                />
              </div>
              {parseFloat(amountReceived) >= total && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                  <p className="text-xs text-emerald-600 font-medium">
                    Change to give
                  </p>
                  <p className="text-3xl font-bold text-emerald-700">
                    ${change.toFixed(2)}
                  </p>
                </div>
              )}
            </div>
          )}

          <Button
            variant="primary"
            size="lg"
            className="w-full justify-center"
            disabled={
              isProcessing ||
              (payMethod === "cash" && parseFloat(amountReceived) < total) ||
              cart.length === 0
            }
            onClick={handlePayment}
          >
            {isProcessing ? (
              "Processing..."
            ) : (
              <>
                <CheckCircle size={17} /> Confirm Payment
              </>
            )}
          </Button>

          <Button variant="outline" size="md" className="w-full justify-center">
            <Printer size={15} /> Print Receipt Only
          </Button>
        </div>
      </Modal>

      {/* Receipt Modal */}
      <Modal
        open={receiptOpen}
        onClose={resetSale}
        title="Payment Successful"
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-center pb-4 border-b border-border">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle size={22} className="text-emerald-600" />
            </div>
            <p className="font-semibold text-foreground">Payment Confirmed</p>
          </div>

          <div className="bg-muted/40 rounded-xl p-5 font-mono text-xs space-y-2">
            <div className="text-center mb-3">
              <p className="font-bold text-sm text-foreground">
                DotPOS — Tech Supplies
              </p>
              <p className="text-muted-foreground">
                {now.toLocaleDateString()} {now.toLocaleTimeString()}
              </p>
              <p className="text-muted-foreground">
                RCP-{now.getTime().toString().slice(-6)}
              </p>
            </div>

            <div className="border-t border-dashed border-border pt-2 space-y-1">
              {cart.map((c) => (
                <div key={c.product.id} className="flex justify-between">
                  <span className="truncate max-w-[150px]">
                    {c.product.name} ×{c.qty}
                  </span>
                  <span>${(c.product.price * c.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-border pt-2 space-y-1">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discAmt > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Discount</span>
                  <span>-${discAmt.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-foreground">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="text-center border-t border-dashed border-border pt-3 text-muted-foreground">
              <p>Cashier: Sarah M.</p>
              <p className="mt-1">Payment: {payMethod.toUpperCase()}</p>
              <p className="mt-1 text-xs">Thank you for shopping with us!</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 justify-center">
              <Printer size={15} /> Print
            </Button>
            <Button
              variant="primary"
              className="flex-1 justify-center"
              onClick={resetSale}
            >
              New Sale
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
