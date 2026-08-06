import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { CheckCircle, AlertCircle, Save, RefreshCw } from "lucide-react";

const settingSections = [
  {
    id: "store",
    title: "Store Information",
    fields: [
      {
        id: "storeName",
        label: "Store Name",
        value: "Tech Supplies Store",
        type: "text",
        placeholder: "Enter store name"
      },
      {
        id: "address",
        label: "Address",
        value: "12 Market Street, Accra, Ghana",
        type: "text",
        placeholder: "Enter store address"
      },
      {
        id: "phone",
        label: "Phone",
        value: "+233 24 000 0000",
        type: "tel",
        placeholder: "Enter phone number"
      },
      {
        id: "email",
        label: "Email",
        value: "store@techsupplies.com",
        type: "email",
        placeholder: "Enter store email"
      }
    ]
  },
  {
    id: "tax",
    title: "Tax Configuration",
    fields: [
      {
        id: "taxRate",
        label: "Tax Rate (%)",
        value: "8",
        type: "number",
        placeholder: "Enter tax rate"
      },
      {
        id: "taxId",
        label: "Tax ID / TPIN",
        value: "GH123456789",
        type: "text",
        placeholder: "Enter tax ID"
      },
      {
        id: "includeTaxInPrice",
        label: "Include Tax in Product Price",
        value: "No",
        type: "checkbox",
        placeholder: ""
      }
    ]
  },
  {
    id: "receipt",
    title: "Receipt Settings",
    fields: [
      {
        id: "footerMessage",
        label: "Footer Message",
        value: "Thank you for shopping with us!",
        type: "text",
        placeholder: "Enter footer message"
      },
      {
        id: "receiptHeader",
        label: "Receipt Header",
        value: "Tech Supplies — Where Tech Meets Value",
        type: "text",
        placeholder: "Enter receipt header"
      },
      {
        id: "showLogo",
        label: "Show Store Logo on Receipt",
        value: "Yes",
        type: "checkbox",
        placeholder: ""
      }
    ]
  },
  {
    id: "system",
    title: "System Preferences",
    fields: [
      {
        id: "dateFormat",
        label: "Date Format",
        value: "DD/MM/YYYY",
        type: "select",
        options: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
        placeholder: ""
      },
      {
        id: "currency",
        label: "Currency Symbol",
        value: "$",
        type: "text",
        placeholder: "Enter currency symbol"
      },
      {
        id: "lowStockAlert",
        label: "Low Stock Alert Threshold",
        value: "10",
        type: "number",
        placeholder: "Enter threshold"
      }
    ]
  }
];

export function AdminSettings() {
  const [settings, setSettings] = useState(settingSections);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const showToastMessage = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFieldChange = (
    sectionId: string,
    fieldId: string,
    value: string
  ) => {
    setSettings((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              fields: section.fields.map((field) =>
                field.id === fieldId ? { ...field, value } : field
              )
            }
          : section
      )
    );
  };

  const handleSaveAll = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      showToastMessage("Settings saved successfully!", "success");
    }, 500);
  };

  const handleReset = () => {
    setSettings(settingSections);
    showToastMessage("Settings reset to default", "success");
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
            System Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure your POS system preferences
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RefreshCw size={14} className="mr-1" /> Reset
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSaveAll}
            disabled={isSaving}
          >
            <Save size={14} className="mr-1" />{" "}
            {isSaving ? "Saving..." : "Save All"}
          </Button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {settings.map((section) => (
          <Card key={section.id} className="p-5">
            <h3 className="font-semibold text-foreground text-md mb-4 pb-3 border-b border-border">
              {section.title}
            </h3>
            <div className="space-y-4">
              {section.fields.map((field) => (
                <div key={field.id}>
                  <label className="text-sm font-medium text-foreground block mb-1.5">
                    {field.label}
                  </label>
                  {field.type === "checkbox" ? (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={field.value === "Yes"}
                        onChange={(e) =>
                          handleFieldChange(
                            section.id,
                            field.id,
                            e.target.checked ? "Yes" : "No"
                          )
                        }
                        className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-muted-foreground">
                        Enable {field.label}
                      </span>
                    </label>
                  ) : field.type === "select" ? (
                    <select
                      value={field.value}
                      onChange={(e) =>
                        handleFieldChange(section.id, field.id, e.target.value)
                      }
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      type={field.type}
                      value={field.value}
                      onChange={(e) =>
                        handleFieldChange(section.id, field.id, e.target.value)
                      }
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Danger Zone */}
      <Card className="p-5 border-red-200 dark:border-red-800">
        <h3 className="font-semibold text-red-600 dark:text-red-400 text-sm mb-4 pb-3 border-b border-red-200 dark:border-red-800">
          Danger Zone
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Clear All Data
              </p>
              <p className="text-xs text-muted-foreground">
                Permanently delete all sales, products, and user data
              </p>
            </div>
            <Button variant="danger" size="sm">
              Clear Data
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Export System Backup
              </p>
              <p className="text-xs text-muted-foreground">
                Download a complete backup of your system data
              </p>
            </div>
            <Button variant="outline" size="sm">
              Export Backup
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
