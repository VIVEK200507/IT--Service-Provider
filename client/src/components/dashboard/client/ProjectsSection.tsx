import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FolderOpen, Clock, Zap, CheckCircle } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description: string;
  status: "Pending" | "In Progress" | "Completed";
  progress: number;
  created_at: string;
}

interface ProjectsSectionProps {
  token: string;
}

const statusConfig = {
  Pending: {
    label: "Pending",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
    icon: Clock,
  },
  "In Progress": {
    label: "In Progress",
    color: "#00D4FF",
    bg: "rgba(0,212,255,0.1)",
    border: "rgba(0,212,255,0.2)",
    icon: Zap,
  },
  Completed: {
    label: "Completed",
    color: "#00C48C",
    bg: "rgba(0,196,140,0.1)",
    border: "rgba(0,196,140,0.2)",
    icon: CheckCircle,
  },
};

const ProjectsSection = ({ token }: ProjectsSectionProps) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/projects/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setProjects(data.projects);
        else setError(data.message);
      } catch {
        setError("Failed to fetch projects.");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [token]);

  if (loading) return (
    <div className="grid md:grid-cols-2 gap-5">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-5 animate-pulse"
          style={{ background: "rgba(255,255,255,0.03)", height: "200px" }}
        />
      ))}
    </div>
  );

  if (error) return (
    <div
      className="rounded-2xl p-5 text-center text-sm"
      style={{ background: "rgba(255,107,107,0.08)", color: "#FF6B6B", border: "1px solid rgba(255,107,107,0.2)" }}
    >
      {error}
    </div>
  );

  if (projects.length === 0) return (
    <div
      className="rounded-2xl p-12 text-center"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <FolderOpen size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
      <p className="text-white font-medium mb-1">No projects yet</p>
      <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
        Your projects will appear here once assigned by the admin.
      </p>
    </div>
  );

  return (
    <div className="grid md:grid-cols-2 gap-5">
      {projects.map((project, i) => {
        const status = statusConfig[project.status];
        const StatusIcon = status.icon;

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="rounded-2xl p-5 flex flex-col gap-4"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
            }}
            whileHover={{
              scale: 1.01,
              boxShadow: "0 8px 30px rgba(108,99,255,0.1)",
              borderColor: "rgba(108,99,255,0.3)",
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.2)" }}
                >
                  <FolderOpen size={18} style={{ color: "#6C63FF" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{project.name}</h3>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                    {new Date(project.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0"
                style={{
                  background: status.bg,
                  border: `1px solid ${status.border}`,
                  color: status.color,
                }}
              >
                <StatusIcon size={11} />
                {status.label}
              </div>
            </div>

            {/* Description */}
            {project.description && (
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                {project.description}
              </p>
            )}

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Progress
                </span>
                <span
                  className="text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {project.progress}%
                </span>
              </div>
              <div
                className="w-full rounded-full overflow-hidden"
                style={{ height: "6px", background: "rgba(255,255,255,0.08)" }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                  }}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ProjectsSection;