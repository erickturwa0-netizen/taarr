"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Diamond,
  Pickaxe,
  Shield,
  Zap,
  Globe,
  Smartphone,
  ChevronRight,
  Star,
  TrendingUp,
  Users,
  Clock,
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: Pickaxe,
      title: "Real-Time Mining",
      desc: "Mine Tanzanian Shillings in real-time with live counters",
    },
    {
      icon: Shield,
      title: "Secure M-Pesa",
      desc: "Deposit and withdraw via M-Pesa, Airtel & Tigo",
    },
    {
      icon: Zap,
      title: "Instant Claims",
      desc: "Claim your earnings every 3 hours automatically",
    },
    {
      icon: Globe,
      title: "Tanzania Focused",
      desc: "Built specifically for Tanzanian investors",
    },
  ];

  const packages = [
    { name: "Bronze", price: "5,000", speed: "1,000", color: "from-orange-600 to-amber-800" },
    { name: "Silver", price: "10,000", speed: "3,000", color: "from-gray-400 to-gray-600" },
    { name: "Gold", price: "20,000", speed: "7,000", color: "from-yellow-500 to-amber-600" },
    { name: "Diamond", price: "50,000", speed: "15,000", color: "from-cyan-400 to-blue-600" },
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-white overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold-400 rounded-full opacity-30"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-glass border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Diamond className="w-8 h-8 text-gold-400" />
            <span className="text-2xl font-bold text-gradient-gold">TANZAMINE</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/auth/login")}
              className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition"
            >
              Login
            </button>
            <button
              onClick={() => router.push("/auth/register")}
              className="px-5 py-2 text-sm font-medium bg-gradient-to-r from-orange-500 to-orange-600 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 inline-block"
          >
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-400 to-orange-500 opacity-20 blur-xl animate-pulse" />
              <div className="relative w-full h-full rounded-full bg-glass border border-gold-400/30 flex items-center justify-center">
                <Pickaxe className="w-16 h-16 text-gold-400" />
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-gradient-gold">TANZAMINE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            Tanzania&apos;s Premier Mining Investment Platform. 
            Mine TZS in real-time with premium packages and instant M-Pesa withdrawals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => router.push("/auth/register")}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full font-bold text-lg glow-orange hover:scale-105 transition"
            >
              Start Mining Now
              <ChevronRight className="inline ml-2 w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-glass rounded-full font-bold text-lg hover:bg-white/10 transition flex items-center justify-center gap-2">
              <Smartphone className="w-5 h-5" />
              Download App
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {[
              { label: "Active Miners", value: "12,450+", icon: Users },
              { label: "TZS Mined", value: "89M+", icon: TrendingUp },
              { label: "Uptime", value: "99.9%", icon: Clock },
              { label: "Rating", value: "4.9/5", icon: Star },
            ].map((stat, i) => (
              <div key={i} className="bg-glass rounded-xl p-4 border border-white/5">
                <stat.icon className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gradient-gold">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12 text-gradient-gold"
          >
            Why Choose TANZAMINE?
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-glass rounded-2xl p-6 border border-white/5 hover:border-orange-500/30 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-4 text-gradient-gold"
          >
            Mining Packages
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Choose your mining power and start earning TZS instantly
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative rounded-2xl p-6 bg-gradient-to-b ${pkg.color} bg-opacity-10 border border-white/10 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy-900/90" />
                <div className="relative">
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-bold text-gradient-gold mb-1">
                    {pkg.price} <span className="text-sm text-gray-400">TZS</span>
                  </div>
                  <div className="text-sm text-gray-300 mb-4">
                    {pkg.speed} TZS/hour
                  </div>
                  <button
                    onClick={() => router.push("/auth/register")}
                    className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg font-medium transition"
                  >
                    Select Package
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Diamond className="w-6 h-6 text-gold-400" />
            <span className="text-xl font-bold text-gradient-gold">TANZAMINE</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 TANZAMINE. All rights reserved. Tanzania&apos;s Premier Mining Platform.
          </p>
        </div>
      </footer>
    </div>
  );
}
