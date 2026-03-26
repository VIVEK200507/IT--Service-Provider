import { useState, useEffect } from "react";
import { CheckCircle, X, CreditCard, Loader } from "lucide-react";

interface Bill {
  id: number;
  project_name: string | null;
  amount: number;
  status: "Paid" | "Unpaid";
}

interface PaymentModalProps {
  bill: Bill;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentStep = "confirm" | "processing" | "success";

const PaymentModal = ({ bill, onClose, onSuccess }: PaymentModalProps) => {
  const [step, setStep] = useState<PaymentStep>("confirm");

  useEffect(() => {
    if (step === "processing") {
      const timer = setTimeout(() => {
        setStep("success");
        onSuccess();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handlePay = () => {
    setStep("processing");
  };

  const spinStyle: React.CSSProperties = {
    color: "#6C63FF",
    animation: "spin 1s linear infinite",
  };

  const progressBarStyle: React.CSSProperties = {
    background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
    animation: "progress 2.5s ease-in-out forwards",
    width: "0%",
    height: "100%",
    borderRadius: "9999px",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 relative"
        style={{
          background: "#121826",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Close Button */}
        {step !== "processing" && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,107,107,0.1)";
              e.currentTarget.style.color = "#FF6B6B";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              e.currentTarget.style.color = "rgba(255,255,255,0.5)";
            }}
          >
            <X size={16} />
          </button>
        )}

        {/* STEP 1 — Confirm */}
        {step === "confirm" && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(108,99,255,0.15)",
                  border: "1px solid rgba(108,99,255,0.2)",
                }}
              >
                <CreditCard size={20} style={{ color: "#6C63FF" }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Confirm Payment</h3>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Review your payment details
                </p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Project</span>
                <span className="text-sm font-medium text-white">
                  {bill.project_name || "General"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>Invoice ID</span>
                <span className="text-sm font-medium text-white">#{bill.id}</span>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-white">Total Amount</span>
                <span
                  className="text-xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  ${bill.amount.toFixed(2)}
                </span>
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.5)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                }}
              >
                Cancel
              </button>
              <button
                onClick={handlePay}
                className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                  boxShadow: "0 4px 15px rgba(108,99,255,0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 6px 25px rgba(108,99,255,0.6)";
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(108,99,255,0.4)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Pay ${bill.amount.toFixed(2)}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 — Processing */}
        {step === "processing" && (
          <div className="py-8 text-center space-y-4">
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes progress {
                0% { width: 0%; }
                100% { width: 100%; }
              }
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}} />
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
              style={{
                background: "rgba(108,99,255,0.15)",
                border: "1px solid rgba(108,99,255,0.2)",
              }}
            >
              <Loader size={28} style={spinStyle} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Processing Payment</h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Please wait while we process your payment...
              </p>
            </div>
            <div
              className="w-full rounded-full overflow-hidden"
              style={{ height: "4px", background: "rgba(255,255,255,0.08)" }}
            >
              <div style={progressBarStyle} />
            </div>
          </div>
        )}

        {/* STEP 3 — Success */}
        {step === "success" && (
          <div className="py-8 text-center space-y-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
              style={{
                background: "rgba(0,196,140,0.15)",
                border: "1px solid rgba(0,196,140,0.3)",
              }}
            >
              <CheckCircle size={28} style={{ color: "#00C48C" }} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Payment Successful!</h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Your payment of{" "}
                <span style={{ color: "#00C48C", fontWeight: "bold" }}>
                  ${bill.amount.toFixed(2)}
                </span>{" "}
                has been processed successfully.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #00C48C, #00D4FF)",
                boxShadow: "0 4px 15px rgba(0,196,140,0.3)",
              }}
            >
              Done ✓
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;