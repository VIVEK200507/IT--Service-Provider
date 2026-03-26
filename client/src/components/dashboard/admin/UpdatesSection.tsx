import { useEffect, useState } from "react";
import { Bell, FolderOpen, Clock, Plus, Trash2, User } from "lucide-react";
import CreateUpdateModal from "./CreateUpdateModal";

interface Update {
  id: number;
  message: string;
  project_name: string | null;
  client_name: string;
  created_at: string;
}

interface UpdatesSectionProps {
  token: string;
}

const UpdatesSection = ({ token }: UpdatesSectionProps) => {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUpdates();
  }, [token]);

  const fetchUpdates = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/updates/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUpdates(data.updates);
      else setError(data.message);
    } catch {
      setError("Failed to fetch updates.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (updateId: number) => {
    if (!confirm("Are you sure you want to delete this update?")) return;
    try {
      await fetch(`http://127.0.0.1:5000/api/updates/${updateId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setUpdates((prev) => prev.filter((u) => u.id !== updateId));
    } catch {
      console.error("Failed to delete update");
    }
  };

  if (loading) return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-5 animate-pulse"
          style={{ background: "rgba(255,255,255,0.03)", height: "100px" }}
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
          {updates.length} update{updates.length !== 1 ? "s" : ""} total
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
          Add Update
        </button>
      </div>

      {/* Empty State */}
      {updates.length === 0 && (
        <div
          className="rounded-2xl p-12 text-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Bell size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          <p className="text-white font-medium mb-1">No updates yet</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Send an update to a client to get started.
          </p>
        </div>
      )}

      {/* Updates Timeline */}
      <div className="relative">
        <div
          className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
          style={{ background: "rgba(108,99,255,0.2)" }}
        />
        <div className="space-y-4">
          {updates.map((update) => (
            <div key={update.id} className="flex gap-4 sm:pl-4">
              {/* Timeline dot */}
              <div className="relative shrink-0 hidden sm:flex items-start pt-1">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center z-10"
                  style={{
                    background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                    boxShadow: "0 0 10px rgba(108,99,255,0.4)",
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>

              {/* Card */}
              <div
                className="flex-1 rounded-2xl p-5 transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(108,99,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
                }}
              >
                {/* Message */}
                <p className="text-sm text-white leading-relaxed mb-3">
                  {update.message}
                </p>

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Client */}
                    <div
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "rgba(0,212,255,0.08)",
                        border: "1px solid rgba(0,212,255,0.15)",
                        color: "#00D4FF",
                      }}
                    >
                      <User size={11} />
                      {update.client_name}
                    </div>

                    {/* Project */}
                    {update.project_name && (
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "rgba(108,99,255,0.08)",
                          border: "1px solid rgba(108,99,255,0.15)",
                          color: "#6C63FF",
                        }}
                      >
                        <FolderOpen size={11} />
                        {update.project_name}
                      </div>
                    )}

                    {/* Date */}
                    <div
                      className="flex items-center gap-1.5 text-xs"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      <Clock size={11} />
                      {new Date(update.created_at).toLocaleString()}
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(update.id)}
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
            </div>
          ))}
        </div>
      </div>

      {/* Create Update Modal */}
      {showModal && (
        <CreateUpdateModal
          token={token}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchUpdates();
          }}
        />
      )}
    </>
  );
};

export default UpdatesSection;