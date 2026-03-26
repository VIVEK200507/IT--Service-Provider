import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "@/components/dashboard/client/Sidebar";
import Navbar from "@/components/dashboard/client/Navbar";
import OverviewCards from "@/components/dashboard/client/OverviewCards";
import ProjectsSection from "@/components/dashboard/client/ProjectsSection";
import UpdatesSection from "@/components/dashboard/client/UpdatesSection";
import BillingSection from "@/components/dashboard/client/BillingSection";
import MeetingsSection from "@/components/dashboard/client/MeetingsSection";

const ClientDashboard = () => {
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

    if (parsedUser.is_admin) {
      navigate("/admin");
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
          userName={user.full_name}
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
                  Here's what's happening with your projects.
                </p>
              </div>
              <OverviewCards token={token} />

              {/* Recent Projects Preview */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-semibold text-white">Recent Projects</h3>
                  <button
                    onClick={() => setActiveSection("projects")}
                    className="text-sm font-medium transition-all duration-200"
                    style={{ color: "#6C63FF" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#00D4FF"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#6C63FF"}
                  >
                    View All →
                  </button>
                </div>
                <ProjectsSection token={token} />
              </div>
            </div>
          )}

          {/* Projects Section */}
          {activeSection === "projects" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">My Projects</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Track the progress of all your projects.
                </p>
              </div>
              <ProjectsSection token={token} />
            </div>
          )}

          {/* Updates Section */}
          {activeSection === "updates" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Updates & Activity</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Stay informed with the latest updates from your projects.
                </p>
              </div>
              <UpdatesSection token={token} />
            </div>
          )}

          {/* Billing Section */}
          {activeSection === "billing" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Billing & Payments</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Manage your invoices and payments.
                </p>
              </div>
              <BillingSection token={token} />
            </div>
          )}

          {/* Meetings Section */}
          {activeSection === "meetings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Meetings</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  View and join your scheduled meetings.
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
          © 2026 GURU I Services. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default ClientDashboard;