"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Shield, Mail, Lock, Eye, EyeOff, Crown } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Check admin credentials
    setTimeout(() => {
      if ((form.email === "admin@tanzamine.com" && form.password === "Admin@2026") ||
          (form.email === "manager@tanzamine.com" && form.password === "Manager@2026")) {
        setLoading(false);
        router.push("/admin/dashboard");
      } else {
        setLoading(false);
        setError("Invalid admin credentials");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center px-4">
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-400 rounded-full opacity-20"
            animate={{ y: [0, -60, 0], opacity: [0, 0.3, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: Math.random() * 5 }}
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-glass rounded-3xl p-8 border border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
              <Crown className="w-8 h-8 text-red-400" />
            </div>
            <h1 className="text-2xl font-bold text-gradient-gold">Admin Portal</h1>
            <p className="text-gray-400 text-sm mt-2">TANZAMINE Management System</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-navy-800 border border-white/10 rounded-xl focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500/50 transition"
                  placeholder="admin@tanzamine.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 bg-navy-800 border border-white/10 rounded-xl focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500/50 transition"
                  placeholder="Enter admin password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-red-500/30 transition disabled:opacity-50"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full mx-auto"
                />
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Shield className="w-5 h-5" />
                  Access Admin Panel
                </span>
              )}
            </button>
          </form>

          <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/5">
            <p className="text-xs text-gray-500 text-center">Default Credentials</p>
            <div className="mt-2 space-y-1 text-xs text-gray-400">
              <p><span className="text-gray-500">Super Admin:</span> admin@tanzamine.com / Admin@2026</p>
              <p><span className="text-gray-500">Manager:</span> manager@tanzamine.com / Manager@2026</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
