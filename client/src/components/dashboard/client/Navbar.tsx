import { Menu, Bell, User } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  userName: string;
  setIsOpen: (open: boolean) => void;
}

const sectionTitles: Record<string, string> = {
  dashboard: "Dashboard Overview",
  projects: "My Projects",
  updates: "Updates & Activity",
  billing: "Billing & Payments",
  meetings: "Meetings",
};

const Navbar = ({ activeSection, userName, setIsOpen }: NavbarProps) => {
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
            {sectionTitles[activeSection] || "Dashboard"}
          </h1>
          <p className="text-xs text-gray-500 hidden sm:block">
            GURU I Services Client Portal
          </p>
        </div>
      </div>

      {/* Right — Notification + User */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button
          className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(108,99,255,0.15)";
            e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
          }}
        >
          <Bell size={16} className="text-gray-400" />
          {/* Notification dot */}
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "linear-gradient(135deg, #6C63FF, #00D4FF)" }}
          />
        </button>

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
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;