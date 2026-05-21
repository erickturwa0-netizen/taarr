"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Users, Copy, Check, Trophy, TrendingUp,
  UserPlus, Crown, Gem, Zap, Shield
} from "lucide-react";

const REFERRAL_CODE = "TZNABC123";
const REFERRAL_LINK = `https://tanzamine.com/ref/${REFERRAL_CODE}`;

const TEAM_MEMBERS = [
  { id: 1, name: "Alice Joseph", package: "gold", earnings: 15000, joined: "2026-05-01", avatar: null },
  { id: 2, name: "Bob Mwinyi", package: "silver", earnings: 8000, joined: "2026-05-05", avatar: null },
  { id: 3, name: "Caroline John", package: "bronze", earnings: 3000, joined: "2026-05-10", avatar: null },
  { id: 4, name: "David Kato", package: "diamond", earnings: 25000, joined: "2026-05-12", avatar: null },
];

const LEADERBOARD = [
  { rank: 1, name: "David Kato", referrals: 45, earnings: 450000, avatar: null },
  { rank: 2, name: "Alice Joseph", referrals: 32, earnings: 320000, avatar: null },
  { rank: 3, name: "Bob Mwinyi", referrals: 28, earnings: 280000, avatar: null },
];

const PACKAGE_ICONS: Record<string, any> = {
  bronze: Shield,
  silver: Zap,
  gold: Crown,
  diamond: Gem,
};

const PACKAGE_COLORS: Record<string, string> = {
  bronze: "text-orange-600",
  silver: "text-gray-400",
  gold: "text-yellow-400",
  diamond: "text-cyan-400",
};

export default function TeamPage() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("team");

  const copyLink = () => {
    navigator.clipboard.writeText(REFERRAL_LINK);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalEarnings = TEAM_MEMBERS.reduce((sum, m) => sum + m.earnings, 0);
  const totalMembers = TEAM_MEMBERS.length;

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">My Team</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl p-5 border border-orange-500/20">
            <Users className="w-6 h-6 text-orange-400 mb-2" />
            <p className="text-2xl font-bold">{totalMembers}</p>
            <p className="text-xs text-gray-400">Team Members</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl p-5 border border-green-500/20">
            <TrendingUp className="w-6 h-6 text-green-400 mb-2" />
            <p className="text-2xl font-bold">{totalEarnings.toLocaleString()}</p>
            <p className="text-xs text-gray-400">Total Earnings (TZS)</p>
          </div>
        </motion.div>

        {/* Referral Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-5 border border-white/10"
        >
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-orange-400" />
            Your Referral Link
          </h3>
          <p className="text-sm text-gray-400 mb-3">Share with friends and earn 10% commission</p>
          <div className="flex items-center gap-2 bg-navy-900/50 rounded-xl p-3 border border-white/5">
            <code className="text-sm text-gold-400 flex-1 truncate">{REFERRAL_LINK}</code>
            <button
              onClick={copyLink}
              className="p-2 bg-orange-500/20 rounded-lg hover:bg-orange-500/30 transition"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-orange-400" />}
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("team")}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              activeTab === "team" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "bg-white/5 text-gray-400"
            }`}
          >
            My Team
          </button>
          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              activeTab === "leaderboard" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "bg-white/5 text-gray-400"
            }`}
          >
            Leaderboard
          </button>
        </div>

        {activeTab === "team" ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {TEAM_MEMBERS.map((member, i) => {
              const Icon = PACKAGE_ICONS[member.package] || Shield;
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-glass rounded-xl p-4 border border-white/5 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400/20 to-orange-500/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{member.name}</p>
                      <Icon className={`w-4 h-4 ${PACKAGE_COLORS[member.package]}`} />
                    </div>
                    <p className="text-xs text-gray-400">Joined {member.joined}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-400">+{member.earnings.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">TZS earned</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {LEADERBOARD.map((user, i) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-glass rounded-xl p-4 border border-white/5 flex items-center gap-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  user.rank === 1 ? "bg-yellow-500/20 text-yellow-400" :
                  user.rank === 2 ? "bg-gray-400/20 text-gray-300" :
                  user.rank === 3 ? "bg-orange-600/20 text-orange-400" :
                  "bg-white/5 text-gray-400"
                }`}>
                  {user.rank === 1 ? <Trophy className="w-5 h-5" /> : user.rank}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.referrals} referrals</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gradient-gold">{user.earnings.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">TZS</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: Users, label: "Home", path: "/dashboard" },
            { id: "mining", icon: TrendingUp, label: "Mining", path: "/dashboard" },
            { id: "recharge", icon: UserPlus, label: "Recharge", path: "/recharge" },
            { id: "withdraw", icon: ArrowLeft, label: "Withdraw", path: "/withdraw" },
            { id: "team", icon: Users, label: "Team", path: "/team" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "team" ? "text-orange-400" : "text-gray-500"}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
