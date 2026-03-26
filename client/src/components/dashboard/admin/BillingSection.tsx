import { useEffect, useState } from "react";
import { CreditCard, CheckCircle, AlertCircle, Plus, Trash2, User } from "lucide-react";
import CreateBillingModal from "./CreateBillingModal";

interface Bill {
  id: number;
  client_name: string;
  project_name: string | null;
  amount: number;
  status: "Paid" | "Unpaid";
  created_at: string;
  paid_at: string | null;
}

interface BillingSectionProps {
  token: string;
}

const BillingSection = ({ token }: BillingSectionProps) => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchBilling();
  }, [token]);

  const fetchBilling = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/billing/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setBills(data.billing);
      else setError(data.message);
    } catch {
      setError("Failed to fetch billing records.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (billingId: number) => {
    if (!confirm("Are you sure you want to delete this billing record?")) return;
    try {
      await fetch(`http://127.0.0.1:5000/api/billing/${billingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setBills((prev) => prev.filter((b) => b.id !== billingId));
    } catch {
      console.error("Failed to delete billing record");
    }
  };

  if (loading) return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-5 animate-pulse"
          style={{ background: "rgba(255,255,255,0.03)", height: "80px" }}
        />
      ))}
    </div>
  );

  if (error) return (
    <div
      className="rounded-2xl p-5 text-center text-sm"
      style={{
        background: "rgba(255,107,107,0.08)",
        color: "#FF6B6B",
        border: "1px solid rgba(255,107,107,0.2)",
      }}
    >
      {error}
    </div>
  );

  const totalPaid = bills.filter((b) => b.status === "Paid").reduce((s, b) => s + b.amount, 0);
  const totalUnpaid = bills.filter((b) => b.status === "Unpaid").reduce((s, b) => s + b.amount, 0);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          {bills.length} invoice{bills.length !== 1 ? "s" : ""} total
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
            boxShadow: "0 4px 15px rgba(108,99,255,0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(108,99,255,0.5)";
            e.currentTarget.style.transform = "scale(1.02)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(108,99,255,0.3)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <Plus size={16} />
          Add Invoice
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          {
            label: "Total Invoices",
            value: bills.length,
            color: "#6C63FF",
            bg: "rgba(108,99,255,0.1)",
            border: "rgba(108,99,255,0.2)",
          },
          {
            label: "Total Paid",
            value: `$${totalPaid.toFixed(2)}`,
            color: "#00C48C",
            bg: "rgba(0,196,140,0.1)",
            border: "rgba(0,196,140,0.2)",
          },
          {
            label: "Total Unpaid",
            value: `$${totalUnpaid.toFixed(2)}`,
            color: "#FF6B6B",
            bg: "rgba(255,107,107,0.1)",
            border: "rgba(255,107,107,0.2)",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl p-4"
            style={{ background: card.bg, border: `1px solid ${card.border}` }}
          >
            <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>
              {card.label}
            </p>
            <p className="text-2xl font-bold" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {bills.length === 0 && (
        <div
          className="rounded-2xl p-12 text-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <CreditCard size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          <p className="text-white font-medium mb-1">No invoices yet</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Create your first invoice for a client.
          </p>
        </div>
      )}

      {/* Billing Table */}
      {bills.length > 0 && (
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Table Header */}
          <div
            className="grid grid-cols-5 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
            style={{
              background: "rgba(255,255,255,0.03)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <span>Client</span>
            <span>Project</span>
            <span>Amount</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          {/* Table Rows */}
          {bills.map((bill, i) => (
            <div
              key={bill.id}
              className="grid grid-cols-5 px-5 py-4 items-center transition-all duration-200"
              style={{
                borderBottom: i < bills.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {/* Client */}
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #6C63FF, #00D4FF)" }}
                >
                  {bill.client_name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-white font-medium truncate">
                  {bill.client_name}
                </span>
              </div>

              {/* Project */}
              <span className="text-sm truncate pr-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                {bill.project_name || "General"}
              </span>

              {/* Amount */}
              <span
                className="text-sm font-bold"
                style={{ color: "#6C63FF" }}
              >
                ${bill.amount.toFixed(2)}
              </span>

              {/* Status */}
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: bill.status === "Paid" ? "rgba(0,196,140,0.1)" : "rgba(255,107,107,0.1)",
                    border: bill.status === "Paid" ? "1px solid rgba(0,196,140,0.2)" : "1px solid rgba(255,107,107,0.2)",
                    color: bill.status === "Paid" ? "#00C48C" : "#FF6B6B",
                  }}
                >
                  {bill.status === "Paid" ? <CheckCircle size={11} /> : <AlertCircle size={11} />}
                  {bill.status}
                </span>
              </div>

              {/* Delete */}
              <div>
                <button
                  onClick={() => handleDelete(bill.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                  style={{
                    background: "rgba(255,107,107,0.08)",
                    color: "#FF6B6B",
                    border: "1px solid rgba(255,107,107,0.15)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,107,107,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,107,107,0.08)";
                  }}
                >
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Billing Modal */}
      {showModal && (
        <CreateBillingModal
          token={token}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchBilling();
          }}
        />
      )}
    </>
  );
};

export default BillingSection;