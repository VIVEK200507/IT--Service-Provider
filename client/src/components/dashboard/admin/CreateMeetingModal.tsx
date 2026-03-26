import { useState, useEffect } from "react";
import { X, User, Video, Calendar, Link } from "lucide-react";

interface Client {
  id: number;
  full_name: string;
  email: string;
}

interface CreateMeetingModalProps {
  token: string;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateMeetingModal = ({ token, onClose, onSuccess }: CreateMeetingModalProps) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState("");
  const [title, setTitle] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetLink, setMeetLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/auth/clients", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setClients(data.clients);
      } catch {
        console.error("Failed to fetch clients");
      }
    };
    fetchClients();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/meetings/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          client_id: parseInt(clientId),
          title,
          meeting_date: meetingDate,
          meet_link: meetLink,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to schedule meeting.");
        return;
      }

      onSuccess();
    } catch {
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(108,99,255,0.5)";
    e.currentTarget.style.background = "rgba(108,99,255,0.05)";
  };

  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
  };

  // Get minimum date (today)
  const today = new Date().toISOString().slice(0, 16);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 relative"
        style={{
          background: "#121826",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,107,107,0.1)";
            e.currentTarget.style.color = "#FF6B6B";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.color = "rgba(255,255,255,0.5)";
          }}
        >
          <X size={16} />
        </button>

        {/* Title */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white">Schedule Meeting</h3>
          <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            Set up a meeting with a client
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            className="rounded-xl px-4 py-3 text-sm mb-4"
            style={{
              background: "rgba(255,107,107,0.08)",
              color: "#FF6B6B",
              border: "1px solid rgba(255,107,107,0.2)",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Client */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Select Client
            </label>
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                required
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none transition-all duration-200 appearance-none"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              >
                <option value="" style={{ background: "#121826" }}>
                  Choose a client...
                </option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id} style={{ background: "#121826" }}>
                    {client.full_name} ({client.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Meeting Title */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Meeting Title
            </label>
            <div className="relative">
              <Video
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. Project Kickoff Call"
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Meeting Date */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Date & Time
            </label>
            <div className="relative">
              <Calendar
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <input
                type="datetime-local"
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                required
                min={today}
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none transition-all duration-200"
                style={{
                  ...inputStyle,
                  colorScheme: "dark",
                }}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Meet Link */}
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">
              Google Meet Link
            </label>
            <div className="relative">
              <Link
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              />
              <input
                type="url"
                value={meetLink}
                onChange={(e) => setMeetLink(e.target.value)}
                required
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-200"
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>

          {/* Meeting Preview */}
          {title && meetingDate && (
            <div
              className="rounded-xl px-4 py-3 space-y-1"
              style={{
                background: "rgba(108,99,255,0.08)",
                border: "1px solid rgba(108,99,255,0.15)",
              }}
            >
              <p className="text-xs font-semibold" style={{ color: "#6C63FF" }}>
                Meeting Preview
              </p>
              <p className="text-sm text-white font-medium">{title}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                {new Date(meetingDate).toLocaleString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.5)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.color = "rgba(255,255,255,0.5)";
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200"
              style={{
                background: loading
                  ? "rgba(108,99,255,0.5)"
                  : "linear-gradient(135deg, #6C63FF, #00D4FF)",
                boxShadow: "0 4px 15px rgba(108,99,255,0.3)",
                pointerEvents: loading ? "none" : "auto",
              }}
            >
              {loading ? "Scheduling..." : "Schedule Meeting"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMeetingModal;