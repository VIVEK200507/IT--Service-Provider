import { Menu, Shield, User } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  adminName: string;
  setIsOpen: (open: boolean) => void;
}

const sectionTitles: Record<string, string> = {
  dashboard: "Admin Overview",
  clients: "Manage Clients",
  projects: "Manage Projects",
  updates: "Manage Updates",
  billing: "Manage Billing",
  meetings: "Manage Meetings",
};

const Navbar = ({ activeSection, adminName, setIsOpen }: NavbarProps) => {
  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-6 py-4"
      style={{
        background: "rgba(11,15,26,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Left — Hamburger + Page Title */}
      <div className="flex items-center gap-4">
        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden text-gray-400 hover:text-white transition-colors"
        >
          <Menu size={22} />
        </button>

        {/* Page Title */}
        <div>
          <h1 className="text-lg font-bold text-white">
            {sectionTitles[activeSection] || "Admin Dashboard"}
          </h1>
          <p className="text-xs text-gray-500 hidden sm:block">
            GURU I Services — Admin Panel
          </p>
        </div>
      </div>

      {/* Right — Admin Badge + User */}
      <div className="flex items-center gap-3">
        {/* Admin Badge */}
        <div
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
          style={{
            background: "rgba(108,99,255,0.1)",
            border: "1px solid rgba(108,99,255,0.2)",
            color: "#6C63FF",
          }}
        >
          <Shield size={12} />
          Admin
        </div>

        {/* User Info */}
        <div
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
            }}
          >
            <User size={14} className="text-white" />
          </div>
          <span className="text-sm font-medium text-white hidden sm:block">
            {adminName}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;