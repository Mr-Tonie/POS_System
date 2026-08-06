import { useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Filter,
  X,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Modal } from "../../components/ui/Modal";
import type { User, Role } from "../../types";

const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@dotpos.com",
    role: "super_admin",
    avatar: "AD"
  },
  {
    id: "2",
    name: "Sarah Mlambo",
    email: "sarah@dotpos.com",
    role: "cashier",
    avatar: "SM"
  },
  {
    id: "3",
    name: "James Ndewedu",
    email: "james@dotpos.com",
    role: "cashier",
    avatar: "JK"
  },
  {
    id: "4",
    name: "Emily Chengu",
    email: "emily@dotpos.com",
    role: "admin",
    avatar: "EC"
  }
];

export function AdminUsers() {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState<User | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<User | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "cashier" as Role,
    password: ""
  });

  const showToastMessage = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddUser = () => {
    if (!formData.name || !formData.email) {
      showToastMessage("Please fill in all required fields", "error");
      return;
    }

    const newUser: User = {
      id: (users.length + 1).toString(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      avatar: formData.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    };

    setUsers([...users, newUser]);
    showToastMessage(`User ${formData.name} added successfully!`, "success");
    setShowAddModal(false);
    setFormData({ name: "", email: "", role: "cashier", password: "" });
  };

  const handleEditUser = () => {
    if (!showEditModal) return;
    showToastMessage(
      `User ${showEditModal.name} updated successfully!`,
      "success"
    );
    setShowEditModal(null);
  };

  const handleDeleteUser = () => {
    if (!showDeleteModal) return;
    setUsers(users.filter((u) => u.id !== showDeleteModal.id));
    showToastMessage(
      `User ${showDeleteModal.name} removed successfully!`,
      "success"
    );
    setShowDeleteModal(null);
  };

  const getRoleColor = (role: Role) => {
    switch (role) {
      case "super_admin":
        return "danger";
      case "admin":
        return "warning";
      default:
        return "default";
    }
  };

  const getRoleLabel = (role: Role) => {
    switch (role) {
      case "super_admin":
        return "Super Admin";
      case "admin":
        return "Admin";
      default:
        return "Cashier";
    }
  };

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
              <CheckCircle size={16} />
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
            User Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage system users and their roles • {users.length} total
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          <Plus size={16} className="mr-1" /> Add User
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-4">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["User", "Email", "Role", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary">
                        {u.avatar ||
                          u.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                      </div>
                      <span className="font-medium text-foreground">
                        {u.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground text-xs">
                    {u.email}
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant={getRoleColor(u.role)}>
                      {getRoleLabel(u.role)}
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowEditModal(u)}
                        className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        onClick={() => setShowDeleteModal(u)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No users found</p>
            </div>
          )}
        </div>
      </Card>

      {/* Add User Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New User"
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
              placeholder="uncletony@gmail.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Role
            </label>
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value as Role })
              }
              className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="cashier">Cashier</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Temporary Password
            </label>
            <Input
              type="password"
              placeholder="Leave blank to auto-generate"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              className="flex-1"
              onClick={handleAddUser}
            >
              Add User
            </Button>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit User Modal */}
      <Modal
        open={!!showEditModal}
        onClose={() => setShowEditModal(null)}
        title={`Edit User - ${showEditModal?.name}`}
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
                Role
              </label>
              <select
                defaultValue={showEditModal.role}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              >
                <option value="cashier">Cashier</option>
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleEditUser}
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

      {/* Delete User Modal */}
      <Modal
        open={!!showDeleteModal}
        onClose={() => setShowDeleteModal(null)}
        title="Remove User"
      >
        {showDeleteModal && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <AlertCircle size={24} className="text-red-500" />
              <div>
                <p className="font-medium text-foreground">Remove this user?</p>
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
                onClick={handleDeleteUser}
              >
                Remove User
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
