import { useEffect, useState } from "react";
import { Users, FolderOpen, CreditCard, Calendar } from "lucide-react";

interface Stats {
  totalClients: number;
  totalProjects: number;
  totalUnpaid: number;
  totalMeetings: number;
}

interface OverviewCardsProps {
  token: string;
}

const OverviewCards = ({ token }: OverviewCardsProps) => {
  const [stats, setStats] = useState<Stats>({
    totalClients: 0,
    totalProjects: 0,
    totalUnpaid: 0,
    totalMeetings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientsRes, projectsRes, billingRes, meetingsRes] = await Promise.all([
          fetch("http://127.0.0.1:5000/api/auth/clients", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:5000/api/projects/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:5000/api/billing/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://127.0.0.1:5000/api/meetings/", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const clientsData = await clientsRes.json();
        const projectsData = await projectsRes.json();
        const billingData = await billingRes.json();
        const meetingsData = await meetingsRes.json();

        const unpaidCount = billingData.billing
          ? billingData.billing.filter((b: any) => b.status === "Unpaid").length
          : 0;

        setStats({
          totalClients: clientsData.clients ? clientsData.clients.length : 0,
          totalProjects: projectsData.projects ? projectsData.projects.length : 0,
          totalUnpaid: unpaidCount,
          totalMeetings: meetingsData.meetings ? meetingsData.meetings.length : 0,
        });
      } catch {
        console.error("Failed to fetch admin stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [token]);

  const cards = [
    {
      label: "Total Clients",
      value: stats.totalClients,
      icon: Users,
      color: "#6C63FF",
      bg: "rgba(108,99,255,0.1)",
      border: "rgba(108,99,255,0.2)",
    },
    {
      label: "Total Projects",
      value: stats.totalProjects,
      icon: FolderOpen,
      color: "#00D4FF",
      bg: "rgba(0,212,255,0.1)",
      border: "rgba(0,212,255,0.2)",
    },
    {
      label: "Unpaid Invoices",
      value: stats.totalUnpaid,
      icon: CreditCard,
      color: "#FF6B6B",
      bg: "rgba(255,107,107,0.1)",
      border: "rgba(255,107,107,0.2)",
    },
    {
      label: "Total Meetings",
      value: stats.totalMeetings,
      icon: Calendar,
      color: "#00C48C",
      bg: "rgba(0,196,140,0.1)",
      border: "rgba(0,196,140,0.2)",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${card.border}`,
            backdropFilter: "blur(10px)",
            animationDelay: `${i * 0.1}s`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow = `0 8px 30px ${card.bg}`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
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
              className="text-3xl font-bold"
              style={{ color: card.color }}
            >
              {card.value}
            </div>
          )}

          {/* Label */}
          <div className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
            {card.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OverviewCards;