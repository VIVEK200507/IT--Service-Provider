import { useState, useEffect } from "react";
import { X, FolderOpen, User, AlignLeft, BarChart2 } from "lucide-react";

interface Client {
  id: number;
  full_name: string;
  email: string;
}

interface CreateProjectModalProps {
  token: string;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateProjectModal = ({ token, onClose, onSuccess }: CreateProjectModalProps) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/auth/clients", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setClients(data.clients);
      } catch {
        console.error("Failed to fetch clients");
      }
    };
    fetchClients();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/projects/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          client_id: parseInt(clientId),
          name,
          description,
          status,
          progress,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create project.");
        return;
      }

      onSuccess();
    } catch {
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(108,99,255,0.5)";
    e.currentTarget.style.background = "rgba(108,99,255,0.05)";
  };

  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto"
        style={{
          background: "#121826",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Close Button */}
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

        {/* Title */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white">Create Project</h3>
          <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            Assign a new project to a client
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            className="rounded-xl px-4 py-3 text-sm mb-4"
            style={{
              background: "rgba(255,107,107,0.08)",
              color: "#FF6B6B",
              border: "1px solid rgba(255,107,107,0.2)",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Client */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Select Client
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                required
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none transition-all duration-200 appearance-none"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              >
                <option value="" style={{ background: "#121826" }}>
                  Choose a client...
                </option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id} style={{ background: "#121826" }}>
                    {client.full_name} ({client.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Name */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Project Name
            </label>
            <div className="relative">
              <FolderOpen
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. E-Commerce Website"
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Description
            </label>
            <div className="relative">
              <AlignLeft
                size={15}
                className="absolute left-3.5 top-3.5"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief project description..."
                rows={3}
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200 resize-none"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all duration-200 appearance-none"
              style={inputStyle}
              onFocus={inputFocus}
              onBlur={inputBlur}
            >
              <option value="Pending" style={{ background: "#121826" }}>Pending</option>
              <option value="In Progress" style={{ background: "#121826" }}>In Progress</option>
              <option value="Completed" style={{ background: "#121826" }}>Completed</option>
            </select>
          </div>

          {/* Progress */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Progress — <span style={{ color: "#6C63FF" }}>{progress}%</span>
            </label>
            <div className="flex items-center gap-3">
              <BarChart2 size={15} style={{ color: "rgba(255,255,255,0.3)", shrink: 0 }} />
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(parseInt(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>
            {/* Progress Preview */}
            <div
              className="w-full rounded-full overflow-hidden mt-2"
              style={{ height: "6px", background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                }}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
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
              type="submit"
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{
                background: loading
                  ? "rgba(108,99,255,0.5)"
                  : "linear-gradient(135deg, #6C63FF, #00D4FF)",
                boxShadow: "0 4px 15px rgba(108,99,255,0.3)",
                pointerEvents: loading ? "none" : "auto",
              }}
            >
              {loading ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;