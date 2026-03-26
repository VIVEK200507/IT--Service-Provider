import { useState, useEffect } from "react";
import { X, User, FolderOpen, DollarSign } from "lucide-react";

interface Client {
  id: number;
  full_name: string;
  email: string;
}

interface Project {
  id: number;
  name: string;
  client_id: number;
}

interface CreateBillingModalProps {
  token: string;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateBillingModal = ({ token, onClose, onSuccess }: CreateBillingModalProps) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [clientId, setClientId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clientsRes, projectsRes] = await Promise.all([
          fetch("http://127.0.0.1:5000/api/auth/clients", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:5000/api/projects/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        const clientsData = await clientsRes.json();
        const projectsData = await projectsRes.json();
        if (clientsRes.ok) setClients(clientsData.clients);
        if (projectsRes.ok) setProjects(projectsData.projects);
      } catch {
        console.error("Failed to fetch data");
      }
    };
    fetchData();
  }, [token]);

  // Filter projects by selected client
  useEffect(() => {
    if (clientId) {
      setFilteredProjects(
        projects.filter((p) => p.client_id === parseInt(clientId))
      );
      setProjectId("");
    } else {
      setFilteredProjects([]);
    }
  }, [clientId, projects]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/billing/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          client_id: parseInt(clientId),
          project_id: projectId ? parseInt(projectId) : null,
          amount: parseFloat(amount),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create invoice.");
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

  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(108,99,255,0.5)";
    e.currentTarget.style.background = "rgba(108,99,255,0.05)";
  };

  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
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
          <h3 className="text-lg font-bold text-white">Create Invoice</h3>
          <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            Generate a new invoice for a client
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

          {/* Project (optional) */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Link to Project{" "}
              <span style={{ color: "rgba(255,255,255,0.3)", fontWeight: "normal" }}>
                (optional)
              </span>
            </label>
            <div className="relative">
              <FolderOpen
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                disabled={!clientId || filteredProjects.length === 0}
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none transition-all duration-200 appearance-none disabled:opacity-40"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              >
                <option value="" style={{ background: "#121826" }}>
                  {!clientId
                    ? "Select a client first..."
                    : filteredProjects.length === 0
                    ? "No projects for this client"
                    : "Choose a project..."}
                </option>
                {filteredProjects.map((project) => (
                  <option key={project.id} value={project.id} style={{ background: "#121826" }}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Amount (USD)
            </label>
            <div className="relative">
              <DollarSign
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                step="0.01"
                placeholder="e.g. 2499.00"
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Amount Preview */}
          {amount && parseFloat(amount) > 0 && (
            <div
              className="rounded-xl px-4 py-3 flex items-center justify-between"
              style={{
                background: "rgba(108,99,255,0.08)",
                border: "1px solid rgba(108,99,255,0.15)",
              }}
            >
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Invoice Total
              </span>
              <span
                className="text-lg font-bold"
                style={{
                  background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ${parseFloat(amount).toFixed(2)}
              </span>
            </div>
          )}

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
              {loading ? "Creating..." : "Create Invoice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBillingModal;