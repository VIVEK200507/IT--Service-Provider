import { useEffect, useState } from "react";
import { Calendar, Video, Clock, Plus, Trash2, User, ExternalLink } from "lucide-react";
import CreateMeetingModal from "./CreateMeetingModal";

interface Meeting {
  id: number;
  title: string;
  meeting_date: string;
  meet_link: string;
  client_name: string;
  client_email: string;
  created_at: string;
}

interface MeetingsSectionProps {
  token: string;
}

const MeetingsSection = ({ token }: MeetingsSectionProps) => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchMeetings();
  }, [token]);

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

  const handleDelete = async (meetingId: number) => {
    if (!confirm("Are you sure you want to delete this meeting?")) return;
    try {
      await fetch(`http://127.0.0.1:5000/api/meetings/${meetingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setMeetings((prev) => prev.filter((m) => m.id !== meetingId));
    } catch {
      console.error("Failed to delete meeting");
    }
  };

  const isUpcoming = (date: string) => new Date(date) > new Date();

  if (loading) return (
    <div className="grid md:grid-cols-2 gap-5">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl p-5 animate-pulse"
          style={{ background: "rgba(255,255,255,0.03)", height: "180px" }}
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
          {meetings.length} meeting{meetings.length !== 1 ? "s" : ""} total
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
          Schedule Meeting
        </button>
      </div>

      {/* Empty State */}
      {meetings.length === 0 && (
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
            Schedule your first meeting with a client.
          </p>
        </div>
      )}

      {/* Meetings Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {meetings.map((meeting) => {
          const upcoming = isUpcoming(meeting.meeting_date);
          const btnPointer: React.CSSProperties = {
            pointerEvents: upcoming ? "auto" : "none",
          };

          return (
            <div
              key={meeting.id}
              className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: upcoming
                  ? "1px solid rgba(108,99,255,0.3)"
                  : "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(108,99,255,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: upcoming
                        ? "linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,212,255,0.2))"
                        : "rgba(255,255,255,0.05)",
                      border: upcoming
                        ? "1px solid rgba(108,99,255,0.3)"
                        : "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Video
                      size={18}
                      style={{ color: upcoming ? "#6C63FF" : "rgba(255,255,255,0.3)" }}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{meeting.title}</h3>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full mt-0.5 inline-block"
                      style={{
                        background: upcoming ? "rgba(0,196,140,0.1)" : "rgba(255,255,255,0.05)",
                        color: upcoming ? "#00C48C" : "rgba(255,255,255,0.3)",
                        border: upcoming
                          ? "1px solid rgba(0,196,140,0.2)"
                          : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {upcoming ? "Upcoming" : "Past"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Client */}
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                <User size={13} style={{ color: "#00D4FF" }} />
                {meeting.client_name}
              </div>

              {/* Date */}
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                <Clock size={13} style={{ color: "#6C63FF" }} />
                {new Date(meeting.meeting_date).toLocaleString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>

              {/* Footer — Join + Delete */}
              <div className="flex items-center gap-3 mt-1">
                
                <button
                  onClick={() => upcoming && window.open(meeting.meet_link, "_blank")}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                  style={{
                    background: upcoming
                      ? "linear-gradient(135deg, #6C63FF, #00D4FF)"
                      : "rgba(255,255,255,0.05)",
                    color: upcoming ? "white" : "rgba(255,255,255,0.3)",
                    cursor: upcoming ? "pointer" : "default",
                    opacity: upcoming ? 1 : 0.5,
                  }}
                >
                  <ExternalLink size={13} />
                  {upcoming ? "Join Meeting" : "Ended"}
                </button>

                <button
                  onClick={() => handleDelete(meeting.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200"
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

      {/* Create Meeting Modal */}
      {showModal && (
        <CreateMeetingModal
          token={token}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchMeetings();
          }}
        />
      )}
    </>
  );
};

export default MeetingsSection;