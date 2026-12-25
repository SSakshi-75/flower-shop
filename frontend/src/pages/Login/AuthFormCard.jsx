import React, { useState } from "react";

const AuthFormCard = ({ isRegister, setIsRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    remember: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMsg(
      isRegister
        ? "✓ Account created! You can now sign in with your Bloomify profile."
        : "✓ Signed in successfully! Welcome back to Bloomify."
    );
    setTimeout(() => setStatusMsg(""), 4000);
  };

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#F9D9E2] shadow-sm h-full flex flex-col justify-between">
      <div>
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-[#FFF9F7] border border-[#F9D9E2] mb-8">
          <button
            type="button"
            onClick={() => {
              setIsRegister(false);
              setStatusMsg("");
            }}
            className={`py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              !isRegister
                ? "bg-[#3D162C] text-white shadow-sm"
                : "text-[#3D162C] hover:text-[#E05A84]"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRegister(true);
              setStatusMsg("");
            }}
            className={`py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              isRegister
                ? "bg-[#3D162C] text-white shadow-sm"
                : "text-[#3D162C] hover:text-[#E05A84]"
            }`}
          >
            Register
          </button>
        </div>

        <span className="text-xs font-bold tracking-[3px] uppercase text-[#C89B4B]">
          {isRegister ? "New To Bloomify" : "Sign In"}
        </span>
        <h2 className="font-serif text-3xl font-bold text-[#3D162C] mt-1 mb-6">
          {isRegister ? "Join The Floral Club" : "Access Your Account"}
        </h2>

        {statusMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-[#F9D9E2]/60 border border-[#C89B4B] text-sm font-semibold text-[#3D162C]">
            {statusMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full h-12 px-4 rounded-xl bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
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
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full h-12 pl-4 pr-16 rounded-xl bg-[#FFF9F7] border border-[#F9D9E2] text-sm text-[#3D162C] outline-none focus:border-[#C89B4B]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#E05A84] hover:text-[#3D162C]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {!isRegister && (
            <div className="flex items-center justify-between text-xs text-[#6B4E5C]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                  className="accent-[#E05A84] rounded"
                />
                Remember me
              </label>
              <a href="/contact" className="font-semibold text-[#3D162C] hover:text-[#E05A84]">
                Forgot password?
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#3D162C] text-white text-sm font-bold tracking-wide hover:bg-[#E05A84] transition-all duration-300 shadow-lg"
          >
            {isRegister ? "Create Account →" : "Sign In →"}
          </button>
        </form>
      </div>

      <div className="mt-8 pt-5 border-t border-[#F9D9E2] text-center text-xs text-[#6B4E5C]">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className="font-bold text-[#E05A84] hover:underline"
            >
              Login here
            </button>
          </>
        ) : (
          <>
            New to Bloomify?{" "}
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className="font-bold text-[#E05A84] hover:underline"
            >
              Create an account
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthFormCard; 