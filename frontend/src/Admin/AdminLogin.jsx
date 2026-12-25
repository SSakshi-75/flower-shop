import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:64376"
).replace(/\/+$/, "");
const ADMIN_LOGIN_URL = `${API_BASE}/Admin/Login.aspx/LoginAdmin`;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(ADMIN_LOGIN_URL, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const outer = await res.json();
      const data = outer.d || outer;

      if (res.ok && data.success) {
        localStorage.setItem("isAdminLoggedIn", "true");
        localStorage.setItem(
          "adminInfo",
          JSON.stringify(data.admin || { email }),
        );
        navigate("/admin", { replace: true });
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch {
      setError(
        "Backend se connect nahi ho paya. ASP.NET server aur port check karein.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#3D162C] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#E05A84]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#C89B4B]/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#C89B4B] shadow-2xl">
        <div className="text-center mb-7">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF9F7] border border-[#F9D9E2] text-[10px] font-bold tracking-[3px] uppercase text-[#C89B4B]">
            ✿ Bloomify Studio
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#3D162C] mt-3">
            Admin Sign In
          </h1>
          <p className="text-xs text-[#6B4E5C] mt-1">
            Access your floral dashboard, bouquets, and orders
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#F9D9E2]/70 border border-[#E05A84]/30 text-[#3D162C] text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-12 pl-4 pr-12 rounded-xl bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#6B4E5C] hover:text-[#3D162C] transition"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full bg-[#3D162C] text-white text-sm font-bold tracking-wide hover:bg-[#E05A84] transition shadow-lg disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Enter Dashboard →"}
          </button>
        </form>
      </div>
    </section>
  );
}
