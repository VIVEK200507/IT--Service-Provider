import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bell, FolderOpen, Clock } from "lucide-react";

interface Update {
  id: number;
  message: string;
  project_name: string | null;
  created_at: string;
}

interface UpdatesSectionProps {
  token: string;
}

const UpdatesSection = ({ token }: UpdatesSectionProps) => {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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
    fetchUpdates();
  }, [token]);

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

  if (updates.length === 0) return (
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
        Activity updates from your projects will appear here.
      </p>
    </div>
  );

  return (
    <div className="relative">
      {/* Timeline line */}
      <div
        className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
        style={{ background: "rgba(108,99,255,0.2)" }}
      />

      <div className="space-y-4">
        {updates.map((update, i) => (
          <motion.div
            key={update.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="flex gap-4 sm:pl-4"
          >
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
              className="flex-1 rounded-2xl p-5"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Message */}
              <p className="text-sm text-white leading-relaxed mb-3">
                {update.message}
              </p>

              {/* Footer */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Project reference */}
                {update.project_name && (
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(108,99,255,0.1)",
                      border: "1px solid rgba(108,99,255,0.2)",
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
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UpdatesSection;