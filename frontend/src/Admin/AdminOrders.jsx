import React, { useState } from "react";
import { Search } from "lucide-react";
import AdminLayout from "./AdminLayout.jsx";

const initialOrders = [
  {
    id: "#BM-1042",
    customer: "Ananya Sharma",
    items: "Blush Rose Tote Bag × 1",
    total: 1499,
    date: "24 Dec 2026",
    status: "Preparing",
  },
  {
    id: "#BM-1041",
    customer: "Rohan Verma",
    items: "Custom Velvet Roses + Chocolates",
    total: 1849,
    date: "24 Dec 2026",
    status: "Dispatched",
  },
  {
    id: "#BM-1040",
    customer: "Meera Nair",
    items: "Soft Pink Tulip Wrap × 2",
    total: 2798,
    date: "23 Dec 2026",
    status: "Delivered",
  },
];

const statusTabs = ["All", "Preparing", "Dispatched", "Delivered", "Cancelled"];

const statusStyle = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Dispatched":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Cancelled":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-[#F9D9E2] text-[#3D162C] border-[#E05A84]/30";
  }
};

export default function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o)),
    );
  };

  const filtered = orders.filter((o) => {
    const matchStatus = filter === "All" || o.status === filter;
    const q = search.toLowerCase();
    const matchSearch =
      o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <AdminLayout
      title="Orders Management"
      subtitle="Track bouquets and update delivery statuses in real time."
    >
      <div className="bg-white border border-[#F3D5DF] p-5 sm:p-6 space-y-5">
        {/* Top Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F3D5DF]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {statusTabs.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                    active
                      ? "bg-[#3D162C] text-white"
                      : "bg-[#FFF9F7] border border-[#F3D5DF] text-[#6B4E5C] hover:border-[#C89B4B] hover:text-[#3D162C]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#6B4E5C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID or customer..."
              className="w-full h-10 pl-9 pr-4 bg-[#FFF9F7] border border-[#F3D5DF] text-xs outline-none focus:border-[#C89B4B]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center bg-[#FFF9F7] border border-dashed border-[#F3D5DF]">
            <p className="font-serif text-lg font-bold text-[#3D162C]">
              No matching orders
            </p>
            <p className="text-xs text-[#6B4E5C] mt-1">
              Change the status filter or search query.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop & Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-[#6B4E5C] border-b border-[#F3D5DF]">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Items</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((o) => (
                    <tr
                      key={o.id}
                      className="border-b border-[#FFF9F7] last:border-none hover:bg-[#FFF9F7] transition"
                    >
                      <td className="py-4 font-bold">{o.id}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 bg-[#F9D9E2] text-[#3D162C] text-xs font-bold flex items-center justify-center shrink-0">
                            {o.customer.charAt(0)}
                          </span>
                          <span className="font-semibold">{o.customer}</span>
                        </div>
                      </td>
                      <td className="py-4 text-[#6B4E5C]">{o.items}</td>
                      <td className="py-4 text-[#6B4E5C]">{o.date}</td>
                      <td className="py-4 font-bold text-[#E05A84]">
                        ₹{o.total.toLocaleString("en-IN")}
                      </td>
                      <td className="py-4">
                        <select
                          value={o.status}
                          onChange={(e) => updateStatus(o.id, e.target.value)}
                          className={`h-9 px-3 border text-xs font-bold outline-none focus:border-[#C89B4B] ${statusStyle(
                            o.status,
                          )}`}
                        >
                          <option>Preparing</option>
                          <option>Dispatched</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Order Cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((o) => (
                <div
                  key={o.id}
                  className="p-4 bg-[#FFF9F7] border border-[#F3D5DF] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 bg-[#F9D9E2] text-[#3D162C] text-xs font-bold flex items-center justify-center">
                        {o.customer.charAt(0)}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#3D162C]">
                          {o.customer}
                        </p>
                        <p className="text-[11px] text-[#6B4E5C]">
                          {o.id} · {o.date}
                        </p>
                      </div>
                    </div>
                    <span className="font-serif text-base font-bold text-[#E05A84]">
                      ₹{o.total.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B4E5C] bg-white px-3 py-2 border border-[#F3D5DF]">
                    {o.items}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E5C]">
                      Status
                    </span>
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      className={`h-9 px-3 border text-xs font-bold outline-none ${statusStyle(
                        o.status,
                      )}`}
                    >
                      <option>Preparing</option>
                      <option>Dispatched</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
