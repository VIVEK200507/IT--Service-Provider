import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FolderOpen, Zap, CheckCircle, Bell } from "lucide-react";

interface Stats {
  total: number;
  active: number;
  completed: number;
  pending: number;
  latest: string;
}

interface OverviewCardsProps {
  token: string;
}

const cards = (stats: Stats) => [
  {
    label: "Total Projects",
    value: stats.total,
    icon: FolderOpen,
    color: "#6C63FF",
    bg: "rgba(108,99,255,0.1)",
    border: "rgba(108,99,255,0.2)",
  },
  {
    label: "Active Projects",
    value: stats.active,
    icon: Zap,
    color: "#00D4FF",
    bg: "rgba(0,212,255,0.1)",
    border: "rgba(0,212,255,0.2)",
  },
  {
    label: "Completed",
    value: stats.completed,
    icon: CheckCircle,
    color: "#00C48C",
    bg: "rgba(0,196,140,0.1)",
    border: "rgba(0,196,140,0.2)",
  },
  {
    label: "Latest Project",
    value: stats.latest,
    icon: Bell,
    color: "#FF6B6B",
    bg: "rgba(255,107,107,0.1)",
    border: "rgba(255,107,107,0.2)",
    isText: true,
  },
];

const OverviewCards = ({ token }: OverviewCardsProps) => {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    active: 0,
    completed: 0,
    pending: 0,
    latest: "No projects yet",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/projects/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setStats(data);
      } catch {
        console.error("Failed to fetch stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [token]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards(stats).map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="rounded-2xl p-5 flex flex-col gap-4 cursor-default"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${card.border}`,
            backdropFilter: "blur(10px)",
          }}
          whileHover={{
            scale: 1.02,
            boxShadow: `0 8px 30px ${card.bg}`,
          }}
        >
          {/* Icon */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: card.bg, border: `1px solid ${card.border}` }}
          >
            <card.icon size={20} style={{ color: card.color }} />
          </div>

          {/* Value */}
          {loading ? (
            <div
              className="h-8 w-16 rounded-lg animate-pulse"
              style={{ background: "rgba(255,255,255,0.08)" }}
            />
          ) : (
            <div
              className="text-3xl font-bold truncate"
              style={{
                background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: card.isText ? card.color : "transparent",
                fontSize: card.isText ? "1rem" : "1.875rem",
              }}
            >
              {card.value}
            </div>
          )}

          {/* Label */}
          <div className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
            {card.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default OverviewCards;