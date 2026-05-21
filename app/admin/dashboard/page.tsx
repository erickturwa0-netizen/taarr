"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Users, CreditCard, ArrowUpRight, Bell,
  Settings, LogOut, Search, Ban, Check, X, Eye, ChevronDown,
  TrendingUp, TrendingDown, DollarSign, Pickaxe, Clock,
  AlertCircle, FileText, Crown, Shield, Gem, Zap, BarChart3,
  ArrowLeft, Download, Filter, MoreHorizontal,
  ShieldCheck, ShieldOff, MessageCircle, Gift, UserPlus, UserX,
  Lock, Unlock, Activity, Heart
} from "lucide-react";

const STATS = {
  totalUsers: 12450, totalDeposits: 89200000, totalWithdrawals: 45600000,
  pendingRecharges: 23, pendingWithdrawals: 15, activeMiners: 8934,
  dailyRevenue: 5200000, weeklyRevenue: 34500000,
  activeSecurityClaims: 3420, totalFriendships: 8934, pendingFriendRequests: 156,
};

const USERS = [
  { id: "TZN-001", name: "John Mwakalinga", email: "john@example.com", phone: "0712345678", balance: 125000, package: "silver", status: "active", joined: "2026-01-15", referrals: 12, friends: 8, securityClaim: true },
  { id: "TZN-002", name: "Alice Joseph", email: "alice@example.com", phone: "0723456789", balance: 450000, package: "gold", status: "active", joined: "2026-02-01", referrals: 8, friends: 15, securityClaim: true },
  { id: "TZN-003", name: "Bob Mwinyi", email: "bob@example.com", phone: "0734567890", balance: 25000, package: "bronze", status: "banned", joined: "2026-03-10", referrals: 2, friends: 0, securityClaim: false },
  { id: "TZN-004", name: "Caroline John", email: "caroline@example.com", phone: "0745678901", balance: 0, package: "free", status: "active", joined: "2026-04-05", referrals: 0, friends: 3, securityClaim: false },
  { id: "TZN-005", name: "David Kato", email: "david@example.com", phone: "0756789012", balance: 890000, package: "diamond", status: "active", joined: "2025-12-20", referrals: 45, friends: 32, securityClaim: true },
];

const RECHARGES = [
  { id: 1, userId: "TZN-001", username: "John Mwakalinga", package: "Gold", amount: 20000, phone: "0712345678", status: "pending", date: "2026-05-17 09:30", screenshot: true },
  { id: 2, userId: "TZN-002", username: "Alice Joseph", package: "Diamond", amount: 50000, phone: "0723456789", status: "pending", date: "2026-05-17 08:15", screenshot: true },
  { id: 3, userId: "TZN-004", username: "Caroline John", package: "Silver", amount: 10000, phone: "0745678901", status: "approved", date: "2026-05-16 14:20", screenshot: true },
  { id: 4, userId: "TZN-005", username: "David Kato", package: "Bronze", amount: 5000, phone: "0756789012", status: "rejected", date: "2026-05-16 11:00", screenshot: true },
];

const WITHDRAWALS = [
  { id: 1, userId: "TZN-001", username: "John Mwakalinga", amount: 25000, method: "M-Pesa", phone: "0712345678", status: "pending", date: "2026-05-17 10:00" },
  { id: 2, userId: "TZN-005", username: "David Kato", amount: 100000, method: "Airtel Money", phone: "0756789012", status: "approved", date: "2026-05-16 16:30" },
  { id: 3, userId: "TZN-002", username: "Alice Joseph", amount: 50000, method: "Tigo Pesa", phone: "0723456789", status: "rejected", date: "2026-05-16 09:15" },
];

const FRIENDSHIPS = [
  { id: "f1", user1: "John Mwakalinga", user2: "Alice Joseph", createdAt: "2026-05-01", claimsShared: 12, totalShared: 45000 },
  { id: "f2", user1: "David Kato", user2: "Emma Wilson", createdAt: "2026-04-15", claimsShared: 8, totalShared: 32000 },
  { id: "f3", user1: "Alice Joseph", user2: "Caroline John", createdAt: "2026-05-10", claimsShared: 3, totalShared: 8000 },
];

const SECURITY_CLAIMS = [
  { id: "sc1", userId: "TZN-001", username: "John Mwakalinga", active: true, expiresAt: "2026-05-24", purchasedAt: "2026-05-17", renewalCount: 3, totalSpent: 15000 },
  { id: "sc2", userId: "TZN-002", username: "Alice Joseph", active: true, expiresAt: "2026-05-21", purchasedAt: "2026-05-14", renewalCount: 5, totalSpent: 25000 },
  { id: "sc3", userId: "TZN-005", username: "David Kato", active: false, expiresAt: "2026-05-10", purchasedAt: "2026-05-03", renewalCount: 8, totalSpent: 40000 },
];

const CHART_DATA = [
  { name: "Mon", deposits: 4500000, withdrawals: 2300000 },
  { name: "Tue", deposits: 5200000, withdrawals: 3100000 },
  { name: "Wed", deposits: 4800000, withdrawals: 2800000 },
  { name: "Thu", deposits: 6100000, withdrawals: 3500000 },
  { name: "Fri", deposits: 5800000, withdrawals: 4200000 },
  { name: "Sat", deposits: 7200000, withdrawals: 5100000 },
  { name: "Sun", deposits: 6500000, withdrawals: 4800000 },
];

const PACKAGE_CONFIG = [
  { id: "bronze", name: "Bronze", price: 5000, speed: 1000, color: "text-orange-600" },
  { id: "silver", name: "Silver", price: 10000, speed: 3000, color: "text-gray-400" },
  { id: "gold", name: "Gold", price: 20000, speed: 7000, color: "text-yellow-400" },
  { id: "diamond", name: "Diamond", price: 50000, speed: 15000, color: "text-cyan-400" },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecharge, setSelectedRecharge] = useState<any>(null);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<any>(null);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleApproveRecharge = (id: number) => { setShowRechargeModal(false); };
  const handleRejectRecharge = (id: number) => { setShowRechargeModal(false); };
  const handleApproveWithdrawal = (id: number) => { setShowWithdrawModal(false); };
  const handleRejectWithdrawal = (id: number) => { setShowWithdrawModal(false); };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500/10 text-green-400 border-green-500/20";
      case "banned": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "pending": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "approved": return "bg-green-500/10 text-green-400 border-green-500/20";
      case "rejected": return "bg-red-500/10 text-red-400 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-400";
    }
  };

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "users", label: "Users", icon: Users },
    { id: "recharges", label: "Recharges", icon: CreditCard, badge: STATS.pendingRecharges },
    { id: "withdrawals", label: "Withdrawals", icon: ArrowUpRight, badge: STATS.pendingWithdrawals },
    { id: "social", label: "Social", icon: MessageCircle, badge: STATS.pendingFriendRequests },
    { id: "security", label: "Security Claims", icon: ShieldCheck },
    { id: "announcements", label: "Announcements", icon: Bell },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-white">
      <header className="lg:hidden sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-red-400" />
            <span className="font-bold text-gradient-gold">TANZAMINE ADMIN</span>
          </div>
          <button onClick={() => setShowLogoutConfirm(true)} className="p-2 hover:bg-white/5 rounded-lg">
            <LogOut className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-navy-800 border-r border-white/5">
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Crown className="w-8 h-8 text-red-400" />
              <span className="font-bold text-lg text-gradient-gold">TANZAMINE</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Admin Control Panel</p>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    activeTab === item.id
                      ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-white/5">
            <button onClick={() => setShowLogoutConfirm(true)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition">
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-white/5 bg-navy-800/50 backdrop-blur-xl">
            <h1 className="text-xl font-bold capitalize">{activeTab}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-navy-900 rounded-lg border border-white/5">
                <Search className="w-4 h-4 text-gray-500" />
                <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-transparent text-sm focus:outline-none w-48" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center border border-red-500/30">
                  <Shield className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">Super Admin</p>
                  <p className="text-xs text-gray-500">admin@tanzamine.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 lg:p-8 max-w-7xl mx-auto">
            {activeTab === "dashboard" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Users", value: STATS.totalUsers.toLocaleString(), icon: Users, color: "text-blue-400", bg: "bg-blue-500/10", trend: "+12%" },
                    { label: "Total Deposits", value: `TZS ${(STATS.totalDeposits / 1000000).toFixed(1)}M`, icon: CreditCard, color: "text-green-400", bg: "bg-green-500/10", trend: "+8%" },
                    { label: "Active Security", value: STATS.activeSecurityClaims.toLocaleString(), icon: ShieldCheck, color: "text-purple-400", bg: "bg-purple-500/10", trend: "+22%" },
                    { label: "Friendships", value: STATS.totalFriendships.toLocaleString(), icon: Heart, color: "text-pink-400", bg: "bg-pink-500/10", trend: "+18%" },
                  ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                          <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                        <span className="text-xs text-green-400 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> {stat.trend}
                        </span>
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl p-5 border border-yellow-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div>
                        <p className="font-bold">Pending Recharges</p>
                        <p className="text-sm text-gray-400">Awaiting approval</p>
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-yellow-400">{STATS.pendingRecharges}</p>
                    <button onClick={() => setActiveTab("recharges")} className="mt-3 text-sm text-orange-400 hover:text-orange-300 flex items-center gap-1">
                      View All <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl p-5 border border-red-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                        <AlertCircle className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <p className="font-bold">Pending Withdrawals</p>
                        <p className="text-sm text-gray-400">Awaiting approval</p>
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-red-400">{STATS.pendingWithdrawals}</p>
                    <button onClick={() => setActiveTab("withdrawals")} className="mt-3 text-sm text-orange-400 hover:text-orange-300 flex items-center gap-1">
                      View All <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-glass rounded-2xl p-6 border border-white/10">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-400" />
                    Weekly Revenue Overview
                  </h3>
                  <div className="h-64 flex items-end justify-between gap-2">
                    {CHART_DATA.map((day, i) => {
                      const maxVal = Math.max(...CHART_DATA.map(d => d.deposits));
                      const depositHeight = (day.deposits / maxVal) * 100;
                      const withdrawHeight = (day.withdrawals / maxVal) * 100;
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full flex gap-1 h-48 items-end">
                            <motion.div initial={{ height: 0 }} animate={{ height: `${depositHeight}%` }} transition={{ delay: i * 0.1, duration: 0.5 }}
                              className="flex-1 bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-lg min-h-[4px]" />
                            <motion.div initial={{ height: 0 }} animate={{ height: `${withdrawHeight}%` }} transition={{ delay: i * 0.1, duration: 0.5 }}
                              className="flex-1 bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg min-h-[4px]" />
                          </div>
                          <span className="text-xs text-gray-500">{day.name}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-center gap-6 mt-4">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-orange-500" /><span className="text-xs text-gray-400">Deposits</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500" /><span className="text-xs text-gray-400">Withdrawals</span></div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "users" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-navy-800 rounded-xl border border-white/5">
                    <Search className="w-5 h-5 text-gray-500" />
                    <input type="text" placeholder="Search users by name, email, or ID..." className="bg-transparent w-full focus:outline-none text-sm" />
                  </div>
                  <button className="px-4 py-3 bg-orange-500/20 text-orange-400 rounded-xl border border-orange-500/20 hover:bg-orange-500/30 transition">
                    <Filter className="w-5 h-5" />
                  </button>
                </div>
                <div className="bg-glass rounded-2xl border border-white/10 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase">
                          <th className="p-4">User</th>
                          <th className="p-4">Package</th>
                          <th className="p-4">Balance</th>
                          <th className="p-4">Friends</th>
                          <th className="p-4">Security</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {USERS.map((user, i) => (
                          <motion.tr key={user.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                            className="border-b border-white/5 hover:bg-white/5 transition">
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`capitalize font-medium ${
                                user.package === "bronze" ? "text-orange-600" :
                                user.package === "silver" ? "text-gray-400" :
                                user.package === "gold" ? "text-yellow-400" :
                                user.package === "diamond" ? "text-cyan-400" : "text-gray-500"
                              }`}>{user.package}</span>
                            </td>
                            <td className="p-4 font-medium">{user.balance.toLocaleString()} TZS</td>
                            <td className="p-4">
                              <span className="flex items-center gap-1">
                                <Heart className="w-3 h-3 text-pink-400" /> {user.friends}
                              </span>
                            </td>
                            <td className="p-4">
                              {user.securityClaim ? (
                                <span className="flex items-center gap-1 text-green-400"><ShieldCheck className="w-4 h-4" /> Active</span>
                              ) : (
                                <span className="flex items-center gap-1 text-gray-500"><ShieldOff className="w-4 h-4" /> Inactive</span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs border capitalize ${getStatusBadge(user.status)}`}>{user.status}</span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-white/5 rounded-lg transition" title="View"><Eye className="w-4 h-4 text-gray-400" /></button>
                                <button className="p-2 hover:bg-white/5 rounded-lg transition" title="Ban"><Ban className="w-4 h-4 text-red-400" /></button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "recharges" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Recharge Requests</h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-2 bg-orange-500/20 text-orange-400 rounded-lg text-sm border border-orange-500/20">Pending ({STATS.pendingRecharges})</button>
                    <button className="px-3 py-2 bg-white/5 text-gray-400 rounded-lg text-sm">All</button>
                  </div>
                </div>
                <div className="grid gap-4">
                  {RECHARGES.map((recharge, i) => (
                    <motion.div key={recharge.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-gold-400/20 flex items-center justify-center">
                            <CreditCard className="w-6 h-6 text-orange-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold">{recharge.username}</p>
                              <span className="text-xs text-gray-500">{recharge.userId}</span>
                            </div>
                            <p className="text-sm text-gray-400">{recharge.package} Package • {recharge.phone}</p>
                            <p className="text-xs text-gray-500">{recharge.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-xl font-bold text-gradient-gold">{recharge.amount.toLocaleString()} TZS</p>
                            <span className={`px-2 py-1 rounded-full text-xs border capitalize ${getStatusBadge(recharge.status)}`}>{recharge.status}</span>
                          </div>
                          {recharge.status === "pending" && (
                            <div className="flex gap-2">
                              <button onClick={() => { setSelectedRecharge(recharge); setShowRechargeModal(true); }}
                                className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/20 hover:bg-green-500/30 transition text-sm font-medium">
                                <Check className="w-4 h-4 inline mr-1" /> Approve
                              </button>
                              <button onClick={() => handleRejectRecharge(recharge.id)}
                                className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/30 transition text-sm font-medium">
                                <X className="w-4 h-4 inline mr-1" /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-navy-900/50 rounded-xl border border-white/5">
                        <p className="text-xs text-gray-500 mb-2">Payment Screenshot</p>
                        <div className="w-full h-32 bg-navy-900 rounded-lg flex items-center justify-center border border-white/5">
                          <div className="text-center">
                            <FileText className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                            <p className="text-xs text-gray-600">Payment screenshot would be displayed here</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "withdrawals" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Withdrawal Requests</h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-2 bg-orange-500/20 text-orange-400 rounded-lg text-sm border border-orange-500/20">Pending ({STATS.pendingWithdrawals})</button>
                    <button className="px-3 py-2 bg-white/5 text-gray-400 rounded-lg text-sm">All</button>
                  </div>
                </div>
                <div className="grid gap-4">
                  {WITHDRAWALS.map((withdrawal, i) => (
                    <motion.div key={withdrawal.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-400/20 flex items-center justify-center">
                            <ArrowUpRight className="w-6 h-6 text-green-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold">{withdrawal.username}</p>
                              <span className="text-xs text-gray-500">{withdrawal.userId}</span>
                            </div>
                            <p className="text-sm text-gray-400">{withdrawal.method} • {withdrawal.phone}</p>
                            <p className="text-xs text-gray-500">{withdrawal.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-xl font-bold text-gradient-gold">{withdrawal.amount.toLocaleString()} TZS</p>
                            <span className={`px-2 py-1 rounded-full text-xs border capitalize ${getStatusBadge(withdrawal.status)}`}>{withdrawal.status}</span>
                          </div>
                          {withdrawal.status === "pending" && (
                            <div className="flex gap-2">
                              <button onClick={() => { setSelectedWithdrawal(withdrawal); setShowWithdrawModal(true); }}
                                className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/20 hover:bg-green-500/30 transition text-sm font-medium">
                                <Check className="w-4 h-4 inline mr-1" /> Approve
                              </button>
                              <button onClick={() => handleRejectWithdrawal(withdrawal.id)}
                                className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/30 transition text-sm font-medium">
                                <X className="w-4 h-4 inline mr-1" /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Social Tab */}
            {activeTab === "social" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Friendships", value: STATS.totalFriendships.toLocaleString(), icon: Heart, color: "text-pink-400", bg: "bg-pink-500/10" },
                    { label: "Pending Requests", value: STATS.pendingFriendRequests.toLocaleString(), icon: UserPlus, color: "text-blue-400", bg: "bg-blue-500/10" },
                    { label: "Claims Shared", value: "12,450", icon: Gift, color: "text-orange-400", bg: "bg-orange-500/10" },
                    { label: "Avg Friends/User", value: "3.2", icon: Users, color: "text-green-400", bg: "bg-green-500/10" },
                  ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-glass rounded-2xl border border-white/10 overflow-hidden">
                  <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <h3 className="font-bold">Friendships</h3>
                    <button className="text-xs text-orange-400 hover:text-orange-300">Export CSV</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase">
                          <th className="p-4">User 1</th>
                          <th className="p-4">User 2</th>
                          <th className="p-4">Created</th>
                          <th className="p-4">Claims Shared</th>
                          <th className="p-4">Total Shared</th>
                          <th className="p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {FRIENDSHIPS.map((f, i) => (
                          <motion.tr key={f.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                            className="border-b border-white/5 hover:bg-white/5 transition">
                            <td className="p-4 font-medium">{f.user1}</td>
                            <td className="p-4 font-medium">{f.user2}</td>
                            <td className="p-4 text-gray-500">{f.createdAt}</td>
                            <td className="p-4">{f.claimsShared}</td>
                            <td className="p-4 text-orange-400">{f.totalShared.toLocaleString()} TZS</td>
                            <td className="p-4">
                              <button className="p-2 hover:bg-red-500/10 rounded-lg transition" title="Remove Friendship">
                                <UserX className="w-4 h-4 text-red-400" />
                              </button>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Security Claims Tab */}
            {activeTab === "security" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { label: "Active Claims", value: STATS.activeSecurityClaims.toLocaleString(), icon: ShieldCheck, color: "text-green-400", bg: "bg-green-500/10" },
                    { label: "Total Revenue", value: "TZS 17.1M", icon: DollarSign, color: "text-gold-400", bg: "bg-yellow-500/10" },
                    { label: "Expiring Soon", value: "342", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-500/10" },
                  ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-glass rounded-2xl border border-white/10 overflow-hidden">
                  <div className="p-4 border-b border-white/5">
                    <h3 className="font-bold">Active Security Claims</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase">
                          <th className="p-4">User</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Purchased</th>
                          <th className="p-4">Expires</th>
                          <th className="p-4">Renewals</th>
                          <th className="p-4">Total Spent</th>
                          <th className="p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {SECURITY_CLAIMS.map((sc, i) => (
                          <motion.tr key={sc.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                            className="border-b border-white/5 hover:bg-white/5 transition">
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{sc.username}</p>
                                <p className="text-xs text-gray-500">{sc.userId}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs border ${
                                sc.active ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                              }`}>
                                {sc.active ? "Active" : "Expired"}
                              </span>
                            </td>
                            <td className="p-4 text-gray-500">{sc.purchasedAt}</td>
                            <td className="p-4 text-gray-500">{sc.expiresAt}</td>
                            <td className="p-4">{sc.renewalCount}</td>
                            <td className="p-4 font-medium">{sc.totalSpent.toLocaleString()} TZS</td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-white/5 rounded-lg transition"><Eye className="w-4 h-4 text-gray-400" /></button>
                                <button className="p-2 hover:bg-white/5 rounded-lg transition"><Settings className="w-4 h-4 text-gray-400" /></button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "announcements" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Announcements</h2>
                  <button onClick={() => setShowAnnouncementModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition">+ New Announcement</button>
                </div>
                <div className="bg-glass rounded-2xl p-6 border border-white/10">
                  <div className="space-y-4">
                    {[
                      { id: 1, title: "System Maintenance", content: "Scheduled maintenance on May 20, 2026 from 02:00 to 04:00 EAT.", type: "warning", date: "2026-05-17", active: true },
                      { id: 2, title: "New Diamond Package", content: "Introducing the new Diamond package with 15,000 TZS/hour mining speed!", type: "promotion", date: "2026-05-15", active: true },
                      { id: 3, title: "Referral Bonus Increase", content: "Referral bonus increased to 10% for all users.", type: "info", date: "2026-05-10", active: false },
                    ].map((ann, i) => (
                      <motion.div key={ann.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                        className="p-4 bg-navy-900/50 rounded-xl border border-white/5">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`w-2 h-2 rounded-full ${ann.type === "warning" ? "bg-yellow-400" : ann.type === "promotion" ? "bg-orange-400" : "bg-blue-400"}`} />
                              <h3 className="font-bold">{ann.title}</h3>
                              {ann.active && <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Active</span>}
                            </div>
                            <p className="text-sm text-gray-400">{ann.content}</p>
                            <p className="text-xs text-gray-500 mt-2">Posted: {ann.date}</p>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-white/5 rounded-lg transition"><Settings className="w-4 h-4 text-gray-400" /></button>
                            <button className="p-2 hover:bg-red-500/10 rounded-lg transition"><X className="w-4 h-4 text-red-400" /></button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h2 className="text-lg font-bold">Package Configuration</h2>
                <div className="grid gap-4">
                  {PACKAGE_CONFIG.map((pkg, i) => (
                    <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-glass rounded-2xl p-5 border border-white/10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-900 to-navy-800 flex items-center justify-center border border-white/10">
                            <span className={`font-bold ${pkg.color}`}>{pkg.name[0]}</span>
                          </div>
                          <div>
                            <p className="font-bold">{pkg.name} Package</p>
                            <p className="text-sm text-gray-400">{pkg.speed.toLocaleString()} TZS/hour mining speed</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Price</p>
                            <p className="font-bold">{pkg.price.toLocaleString()} TZS</p>
                          </div>
                          <button className="p-2 hover:bg-white/5 rounded-lg transition"><Settings className="w-5 h-5 text-gray-400" /></button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="bg-glass rounded-2xl p-5 border border-white/10">
                  <h3 className="font-bold mb-4">Social & Security Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-xl">
                      <div>
                        <p className="font-medium">Friend Subscription Price</p>
                        <p className="text-sm text-gray-400">Monthly fee for friend system access</p>
                      </div>
                      <span className="font-bold text-gradient-gold">2,000 TZS</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-xl">
                      <div>
                        <p className="font-medium">Security Claim Weekly Price</p>
                        <p className="text-sm text-gray-400">Weekly fee for auto-claim protection</p>
                      </div>
                      <span className="font-bold text-gradient-gold">5,000 TZS</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-xl">
                      <div>
                        <p className="font-medium">Friend Claim Split</p>
                        <p className="text-sm text-gray-400">Owner/Friend reward distribution</p>
                      </div>
                      <span className="font-bold">70% / 30%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-xl">
                      <div>
                        <p className="font-medium">Min Referrals for Friends</p>
                        <p className="text-sm text-gray-400">Required referrals per 30 days</p>
                      </div>
                      <span className="font-bold">1</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-xl">
                      <div>
                        <p className="font-medium">Min Referrals for Security</p>
                        <p className="text-sm text-gray-400">Required referrals to unlock security claim</p>
                      </div>
                      <span className="font-bold">3</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showRechargeModal && selectedRecharge && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-white/10 max-w-md w-full">
              <h2 className="text-xl font-bold text-gradient-gold mb-4">Approve Recharge?</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm"><span className="text-gray-400">User</span><span className="font-medium">{selectedRecharge.username}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Package</span><span className="font-medium">{selectedRecharge.package}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Amount</span><span className="font-bold text-gradient-gold">{selectedRecharge.amount.toLocaleString()} TZS</span></div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowRechargeModal(false)} className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition">Cancel</button>
                <button onClick={() => handleApproveRecharge(selectedRecharge.id)} className="flex-1 py-3 bg-green-500 rounded-xl font-medium hover:bg-green-600 transition"><Check className="w-5 h-5 inline mr-1" /> Approve</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWithdrawModal && selectedWithdrawal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-white/10 max-w-md w-full">
              <h2 className="text-xl font-bold text-gradient-gold mb-4">Approve Withdrawal?</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm"><span className="text-gray-400">User</span><span className="font-medium">{selectedWithdrawal.username}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Method</span><span className="font-medium">{selectedWithdrawal.method}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Amount</span><span className="font-bold text-gradient-gold">{selectedWithdrawal.amount.toLocaleString()} TZS</span></div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowWithdrawModal(false)} className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition">Cancel</button>
                <button onClick={() => handleApproveWithdrawal(selectedWithdrawal.id)} className="flex-1 py-3 bg-green-500 rounded-xl font-medium hover:bg-green-600 transition"><Check className="w-5 h-5 inline mr-1" /> Approve</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAnnouncementModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-white/10 max-w-lg w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gradient-gold">New Announcement</h2>
                <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-white/5 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm text-gray-400 mb-2">Title</label><input type="text" className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" placeholder="Announcement title" /></div>
                <div><label className="block text-sm text-gray-400 mb-2">Content</label><textarea className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none h-32 resize-none" placeholder="Announcement content..." /></div>
                <div><label className="block text-sm text-gray-400 mb-2">Type</label>
                  <select className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none">
                    <option value="info">Info</option><option value="warning">Warning</option><option value="promotion">Promotion</option>
                  </select>
                </div>
                <button onClick={() => setShowAnnouncementModal(false)} className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold glow-orange">Publish Announcement</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-white/10 text-center max-w-sm w-full">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center"><LogOut className="w-8 h-8 text-red-400" /></div>
              <h2 className="text-xl font-bold mb-2">Logout?</h2>
              <p className="text-gray-400 text-sm mb-6">Are you sure you want to logout from admin panel?</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition">Cancel</button>
                <button onClick={() => router.push("/admin/login")} className="flex-1 py-3 bg-red-500 rounded-xl font-medium hover:bg-red-600 transition">Logout</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
