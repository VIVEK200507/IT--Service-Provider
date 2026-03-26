import { useEffect, useState } from "react";
import { FolderOpen, Clock, Zap, CheckCircle, Plus, Trash2, Edit2 } from "lucide-react";
import CreateProjectModal from "./CreateProjectModal";

interface Project {
  id: number;
  client_id: number;
  client_name: string;
  client_email: string;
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
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
    icon: Clock,
  },
  "In Progress": {
    color: "#00D4FF",
    bg: "rgba(0,212,255,0.1)",
    border: "rgba(0,212,255,0.2)",
    icon: Zap,
  },
  Completed: {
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
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, [token]);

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

  const handleDelete = async (projectId: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`http://127.0.0.1:5000/api/projects/${projectId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    } catch {
      console.error("Failed to delete project");
    }
  };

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
          {projects.length} project{projects.length !== 1 ? "s" : ""} total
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
          Add Project
        </button>
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div
          className="rounded-2xl p-12 text-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <FolderOpen size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
          <p className="text-white font-medium mb-1">No projects yet</p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Create your first project for a client.
          </p>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project) => {
          const status = statusConfig[project.status];
          const StatusIcon = status.icon;
          return (
            <div
              key={project.id}
              className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = "1px solid rgba(108,99,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(108,99,255,0.15)",
                      border: "1px solid rgba(108,99,255,0.2)",
                    }}
                  >
                    <FolderOpen size={18} style={{ color: "#6C63FF" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{project.name}</h3>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {project.client_name}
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
                  {project.status}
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
                    style={{ color: "#6C63FF" }}
                  >
                    {project.progress}%
                  </span>
                </div>
                <div
                  className="w-full rounded-full overflow-hidden"
                  style={{ height: "6px", background: "rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${project.progress}%`,
                      background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                    }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {new Date(project.created_at).toLocaleDateString()}
                </span>
                <button
                  onClick={() => handleDelete(project.id)}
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
          );
        })}
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <CreateProjectModal
          token={token}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchProjects();
          }}
        />
      )}
    </>
  );
};

export default ProjectsSection;