import React, { useState } from "react";
import { Mail, ExternalLink, CheckCircle2 } from "lucide-react";
import AdminLayout from "./AdminLayout.jsx";

const initialMessages = [
  {
    id: 1,
    name: "Priya Kapoor",
    email: "priya@example.com",
    subject: "Bridal Bouquet Inquiry",
    message: "Need 6 blush rose bouquets for a wedding next month.",
    status: "Unread",
  },
  {
    id: 2,
    name: "Siddharth Joshi",
    email: "sid@example.com",
    subject: "Corporate Gift Box",
    message: "Can you deliver 15 luxury hampers by Friday?",
    status: "Replied",
  },
];

export default function AdminMessages() {
  const [messages, setMessages] = useState(initialMessages);
  const [filter, setFilter] = useState("All");

  const toggleStatus = (id) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "Unread" ? "Replied" : "Unread" }
          : m,
      ),
    );
  };

  const unreadCount = messages.filter((m) => m.status === "Unread").length;
  const filtered = messages.filter(
    (m) => filter === "All" || m.status === filter,
  );

  return (
    <AdminLayout
      title="Messages & Inquiries"
      subtitle="Respond to custom floral, wedding, and corporate event requests."
    >
      <div className="bg-white border border-[#F3D5DF] p-5 sm:p-6 space-y-5">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3D5DF]">
          <div className="flex items-center gap-2">
            {["All", "Unread", "Replied"].map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#3D162C] text-white"
                      : "bg-[#FFF9F7] border border-[#F3D5DF] text-[#6B4E5C] hover:border-[#C89B4B] hover:text-[#3D162C]"
                  }`}
                >
                  {tab}
                  {tab === "Unread" && unreadCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 bg-[#E05A84] text-white text-[10px]">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inquiry Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((m) => {
            const isUnread = m.status === "Unread";
            return (
              <div
                key={m.id}
                className="bg-[#FFF9F7] p-5 border border-[#F3D5DF] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-[#3D162C] text-[#F9D9E2] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#3D162C] truncate">
                          {m.subject}
                        </h3>
                        <p className="text-xs text-[#6B4E5C] truncate">
                          <strong>{m.name}</strong> · {m.email}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 text-[11px] font-bold shrink-0 ${
                        isUnread
                          ? "bg-[#F9D9E2] text-[#3D162C] border border-[#E05A84]/30"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {m.status}
                    </span>
                  </div>

                  <p className="text-sm text-[#3D162C] bg-white border border-[#F3D5DF] p-4 leading-relaxed">
                    {m.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[#F3D5DF]">
                  <a
                    href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(
                      m.subject,
                    )}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#F3D5DF] text-xs font-bold text-[#3D162C] hover:border-[#C89B4B] transition"
                  >
                    Reply Email
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleStatus(m.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3D162C] text-white text-xs font-bold hover:bg-[#E05A84] transition"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Mark as {isUnread ? "Replied" : "Unread"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
