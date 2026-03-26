import { useEffect, useState } from "react";
import { Calendar, Video, Clock, ExternalLink } from "lucide-react";

interface Meeting {
  id: number;
  title: string;
  meeting_date: string;
  meet_link: string;
  created_at: string;
}

interface MeetingsSectionProps {
  token: string;
}

const MeetingsSection = ({ token }: MeetingsSectionProps) => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/meetings/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setMeetings(data.meetings);
        else setError(data.message);
      } catch {
        setError("Failed to fetch meetings.");
      } finally {
        setLoading(false);
      }
    };
    fetchMeetings();
  }, [token]);

  const isUpcoming = (date: string) => new Date(date) > new Date();

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-5">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="rounded-2xl p-5 animate-pulse"
            style={{ background: "rgba(255,255,255,0.03)", height: "160px" }}
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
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
  }

  if (meetings.length === 0) {
    return (
      <div
        className="rounded-2xl p-12 text-center"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Calendar size={40} className="mx-auto mb-4" style={{ color: "rgba(255,255,255,0.2)" }} />
        <p className="text-white font-medium mb-1">No meetings scheduled</p>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
          Your scheduled meetings will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-5">
      {meetings.map((meeting) => {
        const upcoming = isUpcoming(meeting.meeting_date);
        const cardBorder = upcoming ? "1px solid rgba(108,99,255,0.3)" : "1px solid rgba(255,255,255,0.08)";
        const iconBg = upcoming ? "linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,212,255,0.2))" : "rgba(255,255,255,0.05)";
        const iconBorder = upcoming ? "1px solid rgba(108,99,255,0.3)" : "1px solid rgba(255,255,255,0.08)";
        const iconColor = upcoming ? "#6C63FF" : "rgba(255,255,255,0.3)";
        const badgeBg = upcoming ? "rgba(0,196,140,0.1)" : "rgba(255,255,255,0.05)";
        const badgeColor = upcoming ? "#00C48C" : "rgba(255,255,255,0.3)";
        const badgeBorder = upcoming ? "1px solid rgba(0,196,140,0.2)" : "1px solid rgba(255,255,255,0.08)";
        const btnBg = upcoming ? "linear-gradient(135deg, #6C63FF, #00D4FF)" : "rgba(255,255,255,0.05)";
        const btnColor = upcoming ? "white" : "rgba(255,255,255,0.3)";
        const btnShadow = upcoming ? "0 4px 15px rgba(108,99,255,0.3)" : "none";
        const btnPointer: React.CSSProperties = {
          pointerEvents: upcoming ? "auto" : "none",
        };

        return (
          <div
            key={meeting.id}
            className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: cardBorder,
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: iconBg, border: iconBorder }}
              >
                <Video size={18} style={{ color: iconColor }} />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">{meeting.title}</h3>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full mt-0.5 inline-block"
                  style={{ background: badgeBg, color: badgeColor, border: badgeBorder }}
                >
                  {upcoming ? "Upcoming" : "Past"}
                </span>
              </div>
            </div>

            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              <Clock size={14} style={{ color: "#6C63FF" }} />
              {new Date(meeting.meeting_date).toLocaleString("en-US", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>

            
              <button
              onClick={() => upcoming && window.open(meeting.meet_link, "_blank")}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 w-full"
              style={{
                background: btnBg,
                boxShadow: btnShadow,
                color: btnColor,
                cursor: upcoming ? "pointer" : "default",
                opacity: upcoming ? 1 : 0.5,
              }}
            >
              <ExternalLink size={15} />
              {upcoming ? "Join Meeting" : "Meeting Ended"}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default MeetingsSection;