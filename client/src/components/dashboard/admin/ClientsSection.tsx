import { useEffect, useState } from "react";
import { Users, User, Mail, Calendar, Plus, Trash2 } from "lucide-react";
import CreateClientModal from "./CreateClientModal";

interface Client {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
}

interface ClientsSectionProps {
  token: string;
}

const ClientsSection = ({ token }: ClientsSectionProps) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchClients();
  }, [token]);

  const fetchClients = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/auth/clients", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setClients(data.clients);
      else setError(data.message);
    } catch {
      setError("Failed to fetch clients.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-5 animate-pulse"
          style={{ background: "rgba(255,255,255,0.03)", height: "160px" }}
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

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          {clients.length} client{clients.length !== 1 ? "s" : ""} registered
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
          Add Client
        </button>
      </div>

      {/* Empty State */}
      {clients.length === 0 && (
        <div
          className="rounded-2xl p-12 text-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Users size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          <p className="text-white font-medium mb-1">No clients yet</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Add your first client to get started.
          </p>
        </div>
      )}

      {/* Clients Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clients.map((client) => (
          <div
            key={client.id}
            className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = "1px solid rgba(108,99,255,0.3)";
              e.currentTarget.style.transform = "scale(1.01)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-lg font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                }}
              >
                {client.full_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-white">{client.full_name}</h3>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Client #{client.id}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

            {/* Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                <Mail size={13} style={{ color: "#6C63FF" }} />
                {client.email}
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                <Calendar size={13} style={{ color: "#6C63FF" }} />
                Joined {new Date(client.created_at).toLocaleDateString()}
              </div>
            </div>

            {/* Client ID Badge */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium w-fit"
              style={{
                background: "rgba(108,99,255,0.1)",
                border: "1px solid rgba(108,99,255,0.2)",
                color: "#6C63FF",
              }}
            >
              <User size={11} />
              Active Client
            </div>
          </div>
        ))}
      </div>

      {/* Create Client Modal */}
      {showModal && (
        <CreateClientModal
          token={token}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchClients();
          }}
        />
      )}
    </>
  );
};

export default ClientsSection;