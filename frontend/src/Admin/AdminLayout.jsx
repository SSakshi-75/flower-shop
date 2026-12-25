import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderTree,
  Flower2,
  ShoppingBag,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Bell,
  Maximize2,
  Minimize2,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/logo.png";

const navItems = [
  { label: "Dashboard", path: "/admin", Icon: LayoutDashboard },
  { label: "Categories", path: "/admin/categories", Icon: FolderTree },
  { label: "Products", path: "/admin/products", Icon: Flower2 },
  { label: "Orders", path: "/admin/orders", Icon: ShoppingBag },
  { label: "Messages", path: "/admin/messages", Icon: Mail },
];

export default function AdminLayout({ title, subtitle, children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  let adminName = "Admin";
  let adminRole = "Administrator";
  try {
    const stored = JSON.parse(localStorage.getItem("adminInfo") || "{}");
    if (stored.name) adminName = stored.name;
    if (stored.role) adminRole = stored.role === "Admin" ? "Administrator" : stored.role;
  } catch {
    // ignore malformed localStorage
  }

  const initials = adminName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join("") || "A";

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("adminInfo");
    navigate("/admin/login", { replace: true });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F7] text-[#3D162C] flex flex-col lg:flex-row font-sans">
      {/* Desktop White Sidebar */}
      {sidebarOpen && (
        <aside className="hidden lg:flex w-64 bg-white text-[#3D162C] border-r border-[#F3D5DF] flex-col sticky top-0 h-screen shrink-0">
          {/* Logo Header */}
          <div className="px-5 pt-5 pb-4 border-b border-[#F3D5DF] flex flex-col items-center">
            <Link to="/admin" className="block">
              <img
                src={logo}
                alt="Bloomify Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[2.5px] uppercase text-[#C89B4B] mt-1">
              <Flower2 className="w-3 h-3" />
              Admin Studio
            </p>
          </div>

          <div className="flex-1 flex flex-col justify-between p-4 overflow-y-auto">
            <div>
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[2.5px] text-[#6B4E5C]">
                Management
              </p>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = pathname === item.path;
                  const Icon = item.Icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`group flex items-center gap-3 px-3 py-3 text-sm font-semibold transition-all border-l-2 ${
                        active
                          ? "bg-[#3D162C] text-white border-[#C89B4B]"
                          : "text-[#3D162C] border-transparent hover:bg-[#FFF9F7] hover:border-[#E05A84]"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 flex items-center justify-center transition ${
                          active
                            ? "bg-[#E05A84] text-white"
                            : "bg-[#F9D9E2]/60 text-[#3D162C] group-hover:bg-[#E05A84] group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Clean Logout Button */}
            <div className="pt-4 border-t border-[#F3D5DF]">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#3D162C] text-white text-xs font-bold hover:bg-[#E05A84] transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#3D162C]/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-white h-full border-r border-[#F3D5DF] flex flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F3D5DF]">
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                  <img
                    src={logo}
                    alt="Bloomify Logo"
                    className="h-12 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#3D162C] hover:bg-[#FFF9F7]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = pathname === item.path;
                  const Icon = item.Icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 text-sm font-semibold border-l-2 ${
                        active
                          ? "bg-[#3D162C] text-white border-[#C89B4B]"
                          : "text-[#3D162C] border-transparent hover:bg-[#FFF9F7]"
                      }`}
                    >
                      <span
                        className={`w-8 h-8 flex items-center justify-center ${
                          active
                            ? "bg-[#E05A84] text-white"
                            : "bg-[#F9D9E2]/60 text-[#3D162C]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#3D162C] text-white text-xs font-bold hover:bg-[#E05A84] transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </aside>
        </div>
      )}

      {/* Right Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar (matching reference 3rd image) */}
        <header className="sticky top-0 z-30 bg-white border-b border-[#F3D5DF] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileMenuOpen((prev) => !prev);
                } else {
                  setSidebarOpen((prev) => !prev);
                }
              }}
              aria-label="Toggle sidebar"
              className="p-2 text-[#3D162C] hover:bg-[#FFF9F7] transition"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <Link
              to="/admin/messages"
              aria-label="Notifications"
              className="relative w-9 h-9 border border-[#E5E7EB] flex items-center justify-center text-[#3D162C] hover:bg-[#FFF9F7] transition"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E05A84] text-white text-[10px] font-bold flex items-center justify-center">
                3
              </span>
            </Link>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="hidden sm:flex w-9 h-9 border border-[#E5E7EB] items-center justify-center text-[#3D162C] hover:bg-[#FFF9F7] transition"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="flex items-center gap-2.5 pl-2 pr-1 py-1 hover:bg-[#FFF9F7] transition"
              >
                <span className="w-9 h-9 bg-[#3D162C] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="hidden sm:block text-left leading-tight">
                  <span className="block text-xs font-bold text-[#3D162C]">
                    {adminName}
                  </span>
                  <span className="block text-[11px] text-[#6B4E5C]">
                    {adminRole}
                  </span>
                </span>
                <ChevronDown className="w-4 h-4 text-[#6B4E5C]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-1 w-44 bg-white border border-[#F3D5DF] shadow-lg z-40">
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#3D162C] hover:bg-[#FFF9F7] border-b border-[#F3D5DF]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Website
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#E05A84] hover:bg-[#FFF9F7] text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Title Strip + Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-6">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D162C]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#6B4E5C] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
