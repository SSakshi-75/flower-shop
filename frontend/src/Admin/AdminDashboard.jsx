import React from "react";
import { Link } from "react-router-dom";
import {
  IndianRupee,
  ShoppingBag,
  Flower2,
  Mail,
  Sparkles,
  ArrowRight,
  Plus,
} from "lucide-react";
import AdminLayout from "./AdminLayout.jsx";

const stats = [
  {
    label: "Total Revenue",
    value: "₹1,48,900",
    note: "+18% this month",
    Icon: IndianRupee,
  },
  {
    label: "Active Orders",
    value: "36",
    note: "8 same-day dispatch",
    Icon: ShoppingBag,
  },
  {
    label: "Bouquets Listed",
    value: "24",
    note: "6 curated categories",
    Icon: Flower2,
  },
  {
    label: "New Inquiries",
    value: "03",
    note: "Wedding & custom",
    Icon: Mail,
  },
];

const featuredBouquets = [
  {
    name: "Blush Rose Tote Bag",
    category: "Flower Bags",
    price: "₹1,499",
    sold: "42 sold",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Crimson Velvet Bouquet",
    category: "Roses",
    price: "₹1,199",
    sold: "31 sold",
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Royal Bridal Bouquet",
    category: "Wedding",
    price: "₹2,499",
    sold: "19 sold",
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=85",
  },
];

const recentOrders = [
  {
    id: "#BM-1042",
    customer: "Ananya Sharma",
    item: "Blush Rose Tote Bag",
    amount: "₹1,499",
    status: "Preparing",
  },
  {
    id: "#BM-1041",
    customer: "Rohan Verma",
    item: "Custom Velvet Roses",
    amount: "₹1,849",
    status: "Dispatched",
  },
  {
    id: "#BM-1040",
    customer: "Meera Nair",
    item: "Soft Pink Tulip Wrap",
    amount: "₹1,399",
    status: "Delivered",
  },
];

const statusBadgeClass = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 border border-emerald-200";
    case "Dispatched":
      return "bg-amber-50 text-amber-800 border border-amber-200";
    default:
      return "bg-[#F9D9E2] text-[#3D162C] border border-[#E05A84]/30";
  }
};

export default function AdminDashboard() {
  return (
    <AdminLayout
      title="Studio Dashboard"
      subtitle="Overview of Bloomify orders, signature bouquets, and customer messages."
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => {
          const Icon = s.Icon;
          return (
            <div
              key={s.label}
              className="group bg-white p-5 sm:p-6 border border-[#F3D5DF] border-t-2 border-t-[#C89B4B] hover:border-[#E05A84] transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#C89B4B]">
                    {s.label}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D162C] mt-2">
                    {s.value}
                  </h3>
                </div>
                <span className="w-10 h-10 bg-[#FFF9F7] border border-[#F3D5DF] flex items-center justify-center text-[#E05A84]">
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <p className="inline-block text-xs font-semibold text-[#E05A84] mt-3 px-2.5 py-1 bg-[#FFF9F7] border border-[#F3D5DF]">
                {s.note}
              </p>
            </div>
          );
        })}
      </div>

      {/* Top Performing Bouquets */}
      <div className="bg-white border border-[#F3D5DF] p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F3D5DF]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[2.5px] text-[#C89B4B]">
              <Flower2 className="w-3 h-3" />
              Studio Showcase
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3D162C]">
              Top Performing Bouquets
            </h2>
          </div>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E05A84] hover:underline"
          >
            Manage Catalog
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredBouquets.map((item) => (
            <div
              key={item.name}
              className="group bg-[#FFF9F7] border border-[#F3D5DF] overflow-hidden flex flex-col"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-white">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/55 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 bg-white text-[#3D162C] text-[10px] font-bold uppercase tracking-wider">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 right-3 px-3 py-1 bg-[#3D162C]/90 text-[#F9D9E2] text-[11px] font-bold">
                  {item.sold}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#C89B4B]">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#3D162C] truncate mt-0.5">
                    {item.name}
                  </h3>
                </div>
                <span className="font-serif text-lg font-bold text-[#E05A84] shrink-0">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-6 items-stretch">
        <div className="bg-white p-5 sm:p-6 border border-[#F3D5DF] h-full">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#F3D5DF]">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold">
                Recent Orders
              </h2>
              <p className="text-xs text-[#6B4E5C]">
                Latest floral deliveries in progress
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FFF9F7] border border-[#F3D5DF] text-xs font-bold text-[#E05A84] hover:border-[#C89B4B] transition"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-[#6B4E5C] border-b border-[#F3D5DF]">
                  <th className="pb-3">Order</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Bouquet</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b border-[#FFF9F7] last:border-none hover:bg-[#FFF9F7] transition"
                  >
                    <td className="py-3.5 font-bold">{o.id}</td>
                    <td className="py-3.5 font-medium">{o.customer}</td>
                    <td className="py-3.5 text-[#6B4E5C]">{o.item}</td>
                    <td className="py-3.5 font-bold text-[#E05A84]">
                      {o.amount}
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-3 py-1 text-[11px] font-bold ${statusBadgeClass(
                          o.status,
                        )}`}
                      >
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {recentOrders.map((o) => (
              <div
                key={o.id}
                className="p-4 bg-[#FFF9F7] border border-[#F3D5DF] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#3D162C]">
                    {o.id} · {o.customer}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 text-[10px] font-bold ${statusBadgeClass(
                      o.status,
                    )}`}
                  >
                    {o.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6B4E5C]">{o.item}</span>
                  <span className="font-bold text-[#E05A84]">{o.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Quick Actions */}
        <div className="bg-[#3D162C] text-white p-6 border-2 border-[#C89B4B]/60 h-full flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[2px] uppercase text-[#C89B4B]">
              <Sparkles className="w-3.5 h-3.5" />
              Quick Actions
            </span>
            <h2 className="font-serif text-2xl font-bold mt-2 mb-3">
              Manage Your Studio
            </h2>
            <p className="text-sm text-[#E9DCE1] leading-relaxed mb-6">
              Add seasonal bouquets with photos, update delivery statuses, or
              reply to custom wedding inquiries.
            </p>
          </div>
          <div className="space-y-3">
            <Link
              to="/admin/products"
              className="flex items-center justify-center gap-1.5 w-full py-3.5 bg-[#E05A84] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C89B4B] hover:text-[#3D162C] transition"
            >
              <Plus className="w-4 h-4" />
              Add New Bouquet
            </Link>
            <Link
              to="/admin/orders"
              className="block w-full text-center py-3.5 bg-white/10 text-[#F9D9E2] text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition"
            >
              Update Order Status
            </Link>
            <Link
              to="/admin/messages"
              className="block w-full text-center py-3.5 border border-[#C89B4B] text-[#F9D9E2] text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#3D162C] transition"
            >
              Check Inquiries
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
