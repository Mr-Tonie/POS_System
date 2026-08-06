import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { Modal } from "../../components/ui/Modal";
import {
  UserCheck,
  UserX,
  Plus,
  Edit2,
  Trash2,
  DollarSign,
  ShoppingCart,
  AlertCircle,
  X
} from "lucide-react";
import type { Cashier } from "../../types";

const MOCK_CASHIERS: Cashier[] = [
  {
    id: "1",
    name: "Sarah Mlambo",
    email: "sarah@grocery.com",
    pin: "1234",
    isActive: true,
    shiftSales: 2847,
    transactionCount: 63
  },
  {
    id: "2",
    name: "Mike Chinembiri",
    email: "mike@grocery.com",
    pin: "2345",
    isActive: true,
    shiftSales: 2156,
    transactionCount: 48
  },
  {
    id: "3",
    name: "Elena Tawenga",
    email: "elena@grocery.com",
    pin: "3456",
    isActive: true,
    shiftSales: 1923,
    transactionCount: 42
  },
  {
    id: "4",
    name: "David Kuraira",
    email: "david@grocery.com",
    pin: "4567",
    isActive: false,
    shiftSales: 0,
    transactionCount: 0
  },
  {
    id: "5",
    name: "Lisa Wonga",
    email: "lisa@grocery.com",
    pin: "5678",
    isActive: true,
    shiftSales: 1678,
    transactionCount: 35
  }
];

export function AdminCashiers() {
  const [cashiers, setCashiers] = useState<Cashier[]>(MOCK_CASHIERS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState<Cashier | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<Cashier | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pin: ""
  });

  const showToastMessage = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleCashierStatus = (id: string) => {
    setCashiers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    const cashier = cashiers.find((c) => c.id === id);
    showToastMessage(
      `${cashier?.name} ${cashier?.isActive ? "clocked out" : "clocked in"}`,
      "success"
    );
  };

  const handleAddCashier = () => {
    if (!formData.name || !formData.email || !formData.pin) {
      showToastMessage("Please fill in all fields", "error");
      return;
    }

    if (cashiers.length >= 5) {
      showToastMessage("Maximum 5 cashiers allowed", "error");
      return;
    }

    if (!/^\d{4}$/.test(formData.pin)) {
      showToastMessage("PIN must be exactly 4 digits", "error");
      return;
    }

    const newCashier: Cashier = {
      id: (cashiers.length + 1).toString(),
      name: formData.name,
      email: formData.email,
      pin: formData.pin,
      isActive: false,
      shiftSales: 0,
      transactionCount: 0
    };

    setCashiers([...cashiers, newCashier]);
    showToastMessage(`Cashier ${formData.name} added successfully!`, "success");
    setShowAddModal(false);
    setFormData({ name: "", email: "", pin: "" });
  };

  const handleEditCashier = () => {
    if (!showEditModal) return;
    showToastMessage(
      `Cashier ${showEditModal.name} updated successfully!`,
      "success"
    );
    setShowEditModal(null);
  };

  const handleDeleteCashier = () => {
    if (!showDeleteModal) return;
    setCashiers(cashiers.filter((c) => c.id !== showDeleteModal.id));
    showToastMessage(
      `Cashier ${showDeleteModal.name} removed successfully!`,
      "success"
    );
    setShowDeleteModal(null);
  };

  const activeCount = cashiers.filter((c) => c.isActive).length;
  const totalTodaySales = cashiers
    .filter((c) => c.isActive)
    .reduce((sum, c) => sum + c.shiftSales, 0);
  const totalTransactions = cashiers
    .filter((c) => c.isActive)
    .reduce((sum, c) => sum + c.transactionCount, 0);

  return (
    <div className="p-6 space-y-6">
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
              <UserCheck size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Cashier Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage cashier accounts • {activeCount}/5 active
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          disabled={cashiers.length >= 5}
        >
          <Plus size={16} className="mr-1" /> Add Cashier
        </Button>
      </div>

      {/* Cashiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cashiers.map((cashier) => (
          <Card
            key={cashier.id}
            className="p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    cashier.isActive
                      ? "bg-emerald-100 dark:bg-emerald-900/30"
                      : "bg-muted"
                  }`}
                >
                  <UserCheck
                    size={24}
                    className={
                      cashier.isActive
                        ? "text-emerald-600"
                        : "text-muted-foreground"
                    }
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {cashier.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {cashier.email}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground mt-1">
                    PIN: {cashier.pin}
                  </p>
                </div>
              </div>
              {cashier.isActive && (
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-600 dark:text-emerald-400">
                    Active
                  </span>
                </div>
              )}
            </div>

            {cashier.isActive && (
              <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-muted/20 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Today's Sales</p>
                  <p className="text-lg font-bold text-foreground">
                    ${cashier.shiftSales.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Transactions</p>
                  <p className="text-lg font-bold text-foreground">
                    {cashier.transactionCount}
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button
                variant={cashier.isActive ? "danger" : "success"}
                size="sm"
                className="flex-1"
                onClick={() => toggleCashierStatus(cashier.id)}
              >
                {cashier.isActive ? (
                  <>
                    <UserX size={14} className="mr-1" /> Clock Out
                  </>
                ) : (
                  <>
                    <UserCheck size={14} className="mr-1" /> Clock In
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEditModal(cashier)}
              >
                <Edit2 size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700"
                onClick={() => setShowDeleteModal(cashier)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Stats Card */}
      <Card className="p-5">
        <h3 className="font-semibold text-foreground text-sm mb-4">
          Cashier Performance Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2">
              <DollarSign size={18} className="text-emerald-600" />
              <span className="text-sm text-muted-foreground">Total Today</span>
            </div>
            <span className="font-bold text-foreground">
              ${totalTodaySales.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} className="text-blue-600" />
              <span className="text-sm text-muted-foreground">
                Total Transactions
              </span>
            </div>
            <span className="font-bold text-foreground">
              {totalTransactions}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-950/20">
            <div className="flex items-center gap-2">
              <UserCheck size={18} className="text-purple-600" />
              <span className="text-sm text-muted-foreground">
                Avg per Cashier
              </span>
            </div>
            <span className="font-bold text-foreground">
              ${(totalTodaySales / (activeCount || 1)).toFixed(0)}
            </span>
          </div>
        </div>
      </Card>

      {/* Add Cashier Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Cashier"
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Full Name *
            </label>
            <Input
              placeholder="e.g., Uncle Tony"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Email *
            </label>
            <Input
              type="email"
              placeholder="cashier@store.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              PIN Code (4 digits) *
            </label>
            <Input
              type="password"
              maxLength={4}
              placeholder="****"
              value={formData.pin}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  pin: e.target.value.replace(/\D/g, "").slice(0, 4)
                })
              }
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleAddCashier}
            >
              Add Cashier
            </Button>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Cashier Modal */}
      <Modal
        open={!!showEditModal}
        onClose={() => setShowEditModal(null)}
        title={`Edit Cashier - ${showEditModal?.name}`}
      >
        {showEditModal && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Full Name
              </label>
              <Input defaultValue={showEditModal.name} />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                Email
              </label>
              <Input type="email" defaultValue={showEditModal.email} />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">
                PIN Code
              </label>
              <Input
                type="password"
                maxLength={4}
                defaultValue={showEditModal.pin}
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleEditCashier}
              >
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setShowEditModal(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Cashier Modal */}
      <Modal
        open={!!showDeleteModal}
        onClose={() => setShowDeleteModal(null)}
        title="Remove Cashier"
      >
        {showDeleteModal && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <AlertCircle size={24} className="text-red-500" />
              <div>
                <p className="font-medium text-foreground">
                  Remove this cashier?
                </p>
                <p className="text-sm text-muted-foreground">
                  This will permanently remove "{showDeleteModal.name}" from the
                  system.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="danger"
                className="flex-1"
                onClick={handleDeleteCashier}
              >
                Remove Cashier
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowDeleteModal(null)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
