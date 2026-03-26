import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "@/components/dashboard/admin/Sidebar";
import Navbar from "@/components/dashboard/admin/Navbar";
import OverviewCards from "@/components/dashboard/admin/OverviewCards";
import ClientsSection from "@/components/dashboard/admin/ClientsSection";
import ProjectsSection from "@/components/dashboard/admin/ProjectsSection";
import UpdatesSection from "@/components/dashboard/admin/UpdatesSection";
import BillingSection from "@/components/dashboard/admin/BillingSection";
import MeetingsSection from "@/components/dashboard/admin/MeetingsSection";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string>("");
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!storedToken || !storedUser) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    if (!parsedUser.is_admin) {
      navigate("/dashboard");
      return;
    }

    setToken(storedToken);
    setUser(parsedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user || !token) return null;

  return (
    <div
      className="flex min-h-screen"
      style={{ background: "#0B0F1A", color: "white" }}
    >
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <Navbar
          activeSection={activeSection}
          adminName={user.full_name}
          setIsOpen={setSidebarOpen}
        />

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8">

          {/* Dashboard Overview */}
          {activeSection === "dashboard" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Welcome back, {user.full_name.split(" ")[0]} 👋
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Here's an overview of your client portal.
                </p>
              </div>

              {/* Overview Stats */}
              <OverviewCards token={token} />

              {/* Quick Actions */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-5">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Add Client", section: "clients", color: "#6C63FF", bg: "rgba(108,99,255,0.1)", border: "rgba(108,99,255,0.2)" },
                    { label: "New Project", section: "projects", color: "#00D4FF", bg: "rgba(0,212,255,0.1)", border: "rgba(0,212,255,0.2)" },
                    { label: "Send Update", section: "updates", color: "#00C48C", bg: "rgba(0,196,140,0.1)", border: "rgba(0,196,140,0.2)" },
                    { label: "Schedule Meeting", section: "meetings", color: "#FF6B6B", bg: "rgba(255,107,107,0.1)", border: "rgba(255,107,107,0.2)" },
                  ].map((action) => (
                    <button
                      key={action.label}
                      onClick={() => setActiveSection(action.section)}
                      className="rounded-2xl p-4 text-left transition-all duration-300"
                      style={{
                        background: action.bg,
                        border: `1px solid ${action.border}`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.03)";
                        e.currentTarget.style.boxShadow = `0 8px 25px ${action.bg}`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <p
                        className="text-sm font-semibold"
                        style={{ color: action.color }}
                      >
                        {action.label}
                      </p>
                      <p
                        className="text-xs mt-1"
                        style={{ color: "rgba(255,255,255,0.4)" }}
                      >
                        Click to manage →
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Clients Preview */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-semibold text-white">
                    Recent Clients
                  </h3>
                  <button
                    onClick={() => setActiveSection("clients")}
                    className="text-sm font-medium transition-all duration-200"
                    style={{ color: "#6C63FF" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#00D4FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#6C63FF")}
                  >
                    View All →
                  </button>
                </div>
                <ClientsSection token={token} />
              </div>
            </div>
          )}

          {/* Clients Section */}
          {activeSection === "clients" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Manage Clients
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  View and manage all registered clients.
                </p>
              </div>
              <ClientsSection token={token} />
            </div>
          )}

          {/* Projects Section */}
          {activeSection === "projects" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Manage Projects
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Create and manage projects for your clients.
                </p>
              </div>
              <ProjectsSection token={token} />
            </div>
          )}

          {/* Updates Section */}
          {activeSection === "updates" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Manage Updates
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Send activity updates to your clients.
                </p>
              </div>
              <UpdatesSection token={token} />
            </div>
          )}

          {/* Billing Section */}
          {activeSection === "billing" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Manage Billing
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Create and track invoices for your clients.
                </p>
              </div>
              <BillingSection token={token} />
            </div>
          )}

          {/* Meetings Section */}
          {activeSection === "meetings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Manage Meetings
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Schedule and manage meetings with your clients.
                </p>
              </div>
              <MeetingsSection token={token} />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer
          className="px-6 py-4 text-center text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.25)",
          }}
        >
          © 2026 GURU I Services. All rights reserved. — Admin Panel
        </footer>
      </div>
    </div>
  );
};

export default AdminDashboard;