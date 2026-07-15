"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, User, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/lib/store";

export default function AdminLogin() {
  const { login, isAdmin } = useApp();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (isAdmin) {
    router.push("/admin");
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (username !== "amzad") {
      setError("Invalid username");
      return;
    }

    const success = login(password);
    if (success) {
      router.push("/admin");
    } else {
      setError("Invalid password. Try zinfx2026");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-zinfx-darkest">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-zinfx-mint/10 border border-zinfx-mint/30 flex items-center justify-center mx-auto mb-4">
            <Lock size={28} className="text-zinfx-mint" />
          </div>
          <h1 className="text-2xl font-bold text-zinfx-white mb-2">Admin Panel</h1>
          <p className="text-sm text-zinfx-white/50">
            Sign in to manage your portfolio and inquiries
          </p>
        </div>

        <div className="glass rounded-2xl p-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-red-500/10 border border-red-500/30 mb-6"
            >
              <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm text-zinfx-white/60 mb-2">
                <User size={14} />
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="amzad"
                required
                className="w-full px-4 py-3 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white placeholder:text-zinfx-white/30 focus:border-zinfx-mint/50 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-zinfx-white/60 mb-2">
                <Lock size={14} />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-zinfx-dark border border-zinfx-medium/40 text-zinfx-white placeholder:text-zinfx-white/30 focus:border-zinfx-mint/50 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinfx-white/30 hover:text-zinfx-mint transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-zinfx-mint text-zinfx-darkest font-semibold rounded-xl hover:bg-zinfx-mint-light transition-all hover:shadow-[0_0_30px_rgba(142,182,155,0.3)]"
            >
              Sign In
            </button>
          </form>

          <p className="text-xs text-zinfx-white/30 text-center mt-6">
            Demo credentials: amzad / zinfx2026
          </p>
        </div>
      </motion.div>
    </div>
  );
}
