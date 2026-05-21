"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Bell, Wallet, User, Home, Pickaxe, CreditCard,
  ArrowUpRight, ArrowDownRight, Clock, Gem, Crown,
  Zap, Shield, ChevronRight, TrendingUp, Users,
  Copy, Check, LogOut, Settings, FileText, X,
  ShieldCheck, ShieldOff, MessageCircle, Gift, AlertTriangle,
  Lock, Unlock
} from "lucide-react";

const MOCK_USER = {
  fullName: "John Mwakalinga",
  username: "jmwaka",
  email: "john@example.com",
  balance: 125000,
  withdrawableBalance: 85000,
  referralEarnings: 15000,
  totalMined: 245000,
  miningSpeed: 3000,
  packageType: "silver",
  referralCode: "TZNABC123",
  avatar: null,
  securityClaimActive: true,
  securityClaimExpires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  friendSubscriptionActive: true,
};

const PACKAGES: Record<string, { name: string; color: string; icon: any }> = {
  free: { name: "Free Miner", color: "text-gray-400", icon: Shield },
  bronze: { name: "Bronze", color: "text-orange-600", icon: Shield },
  silver: { name: "Silver", color: "text-gray-300", icon: Zap },
  gold: { name: "Gold", color: "text-yellow-400", icon: Crown },
  diamond: { name: "Diamond", color: "text-cyan-400", icon: Gem },
};

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("home");
  const [miningActive, setMiningActive] = useState(true);
  const [currentBalance, setCurrentBalance] = useState(MOCK_USER.balance);
  const [minedAmount, setMinedAmount] = useState(0);
  const [claimCooldown, setClaimCooldown] = useState(0);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [claimedAmount, setClaimedAmount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Mining Started", message: "Your Silver package is active", time: "2m ago", read: false, type: "info" },
    { id: 2, title: "Referral Bonus", message: "You earned 5,000 TZS", time: "1h ago", read: false, type: "success" },
    { id: 3, title: "Friend Request", message: "David Kato wants to connect", time: "30m ago", read: false, type: "social" },
    { id: 4, title: "Security Alert", message: "Your security claim expires in 2 days", time: "3h ago", read: false, type: "security" },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (!miningActive) return;
    const interval = setInterval(() => {
      setMinedAmount((prev) => prev + MOCK_USER.miningSpeed / 3600);
      setCurrentBalance((prev) => prev + MOCK_USER.miningSpeed / 3600);
    }, 1000);
    return () => clearInterval(interval);
  }, [miningActive]);

  useEffect(() => {
    if (claimCooldown > 0) {
      const timer = setInterval(() => setClaimCooldown((p) => Math.max(0, p - 1)), 1000);
      return () => clearInterval(timer);
    }
  }, [claimCooldown]);

  const handleClaim = () => {
    if (claimCooldown > 0) return;
    const amount = minedAmount;
    setClaimedAmount(amount);
    setMinedAmount(0);
    setClaimCooldown(10800);
    setShowClaimModal(true);
    setTimeout(() => setShowClaimModal(false), 3000);
  };

  const copyReferral = () => {
    navigator.clipboard.writeText(`https://tanzamine.com/ref/${MOCK_USER.referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const pkg = PACKAGES[MOCK_USER.packageType] || PACKAGES.free;
  const PkgIcon = pkg.icon;

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "mining", label: "Mining", icon: Pickaxe },
    { id: "recharge", label: "Recharge", icon: CreditCard },
    { id: "withdraw", label: "Withdraw", icon: ArrowUpRight },
    { id: "social", label: "Social", icon: MessageCircle },
    { id: "profile", label: "Profile", icon: User },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "social": return <Users className="w-4 h-4 text-blue-400" />;
      case "security": return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case "success": return <Check className="w-4 h-4 text-green-400" />;
      default: return <Bell className="w-4 h-4 text-orange-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400/30 to-orange-500/30 flex items-center justify-center border border-gold-400/30">
              <User className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Welcome back,</p>
              <p className="text-sm font-bold">{MOCK_USER.fullName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition"
            >
              <Bell className="w-5 h-5 text-gray-300" />
              {notifications.some((n) => !n.read) && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              )}
            </button>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition">
              <Wallet className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 right-4 z-50 w-80 bg-navy-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold">Notifications</h3>
              <button onClick={() => setShowNotifications(false)}>
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className={`p-3 border-b border-white/5 hover:bg-white/5 cursor-pointer ${!n.read ? "bg-orange-500/5" : ""}`}>
                  <div className="flex items-start gap-2">
                    {getNotificationIcon(n.type)}
                    <div>
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-gray-400">{n.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Security Status Banner */}
        {MOCK_USER.securityClaimActive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-2xl p-4 border border-green-500/20 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-green-400">Security Claim Active</p>
              <p className="text-xs text-gray-400">Auto-claim enabled. Expires in 2 days.</p>
            </div>
            <button
              onClick={() => router.push("/security/claim")}
              className="px-3 py-1.5 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium hover:bg-green-500/30 transition"
            >
              Renew
            </button>
          </motion.div>
        )}

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-5 border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-400">Total Balance</span>
              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Live
              </span>
            </div>
            <div className="text-3xl font-bold text-gradient-gold mb-1">
              {currentBalance.toLocaleString("en-TZ")} <span className="text-lg text-gray-400">TZS</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 mb-1">Withdrawable</p>
                <p className="text-sm font-bold text-green-400">{MOCK_USER.withdrawableBalance.toLocaleString()}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 mb-1">Referral</p>
                <p className="text-sm font-bold text-orange-400">{MOCK_USER.referralEarnings.toLocaleString()}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 mb-1">Total Mined</p>
                <p className="text-sm font-bold text-gold-400">{MOCK_USER.totalMined.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mining Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-glass rounded-2xl p-6 border border-white/10 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <PkgIcon className={`w-5 h-5 ${pkg.color}`} />
            <span className={`font-bold ${pkg.color}`}>{pkg.name} Package</span>
          </div>

          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-orange-500/20" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 rounded-full border-t-2 border-orange-500"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="absolute inset-2 rounded-full border-b-2 border-gold-400/50"
            />
            <div className="absolute inset-4 rounded-full bg-gradient-to-b from-navy-800 to-navy-900 flex flex-col items-center justify-center border border-white/10">
              <Pickaxe className="w-8 h-8 text-orange-400 mb-1" />
              <span className="text-2xl font-bold">{(MOCK_USER.miningSpeed).toLocaleString()}</span>
              <span className="text-xs text-gray-400">TZS/hour</span>
            </div>
            {miningActive && (
              <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-xl animate-pulse" />
            )}
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-400 mb-1">Currently Mining</p>
            <p className="text-3xl font-bold text-gradient-gold">+{minedAmount.toFixed(4)}</p>
            <p className="text-xs text-gray-500">TZS this session</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-4">
            <Clock className="w-4 h-4" />
            {claimCooldown > 0 ? (
              <span>Next claim in {formatTime(claimCooldown)}</span>
            ) : (
              <span className="text-green-400">Ready to claim!</span>
            )}
          </div>

          <button
            onClick={handleClaim}
            disabled={claimCooldown > 0 || minedAmount <= 0}
            className={`w-full py-4 rounded-xl font-bold text-lg transition ${
              claimCooldown > 0 || minedAmount <= 0
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-orange-500 to-orange-600 glow-orange hover:scale-[1.02]"
            }`}
          >
            {claimCooldown > 0 ? `Wait ${formatTime(claimCooldown)}` : "CLAIM REWARDS"}
          </button>
        </motion.div>

        {/* Quick Actions Grid - Updated with Social & Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-3"
        >
          <button
            onClick={() => router.push("/recharge")}
            className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl p-4 border border-orange-500/20 hover:border-orange-500/40 transition text-left"
          >
            <CreditCard className="w-6 h-6 text-orange-400 mb-2" />
            <p className="font-bold text-sm">Recharge</p>
            <p className="text-xs text-gray-400">Upgrade mining power</p>
          </button>
          <button
            onClick={() => router.push("/withdraw")}
            className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-xl p-4 border border-green-500/20 hover:border-green-500/40 transition text-left"
          >
            <ArrowUpRight className="w-6 h-6 text-green-400 mb-2" />
            <p className="font-bold text-sm">Withdraw</p>
            <p className="text-xs text-gray-400">Cash out to M-Pesa</p>
          </button>
          <button
            onClick={() => router.push("/social/friends")}
            className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl p-4 border border-blue-500/20 hover:border-blue-500/40 transition text-left"
          >
            <MessageCircle className="w-6 h-6 text-blue-400 mb-2" />
            <p className="font-bold text-sm">Social Hub</p>
            <p className="text-xs text-gray-400">Friends & claims</p>
          </button>
          <button
            onClick={() => router.push("/security/claim")}
            className={`rounded-xl p-4 border transition text-left ${
              MOCK_USER.securityClaimActive
                ? "bg-gradient-to-br from-green-500/20 to-emerald-600/20 border-green-500/20 hover:border-green-500/40"
                : "bg-gradient-to-br from-red-500/20 to-orange-600/20 border-red-500/20 hover:border-red-500/40"
            }`}
          >
            {MOCK_USER.securityClaimActive ? (
              <ShieldCheck className="w-6 h-6 text-green-400 mb-2" />
            ) : (
              <ShieldOff className="w-6 h-6 text-red-400 mb-2" />
            )}
            <p className="font-bold text-sm">Security</p>
            <p className="text-xs text-gray-400">
              {MOCK_USER.securityClaimActive ? "Protected" : "Activate now"}
            </p>
          </button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="bg-glass rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-xs text-gray-400">Daily Earnings</span>
            </div>
            <p className="text-lg font-bold">72,000 TZS</p>
          </div>
          <div className="bg-glass rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-gray-400">Active Refs</span>
            </div>
            <p className="text-lg font-bold">12 Members</p>
          </div>
          <div className="bg-glass rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <ArrowDownRight className="w-4 h-4 text-red-400" />
              <span className="text-xs text-gray-400">Withdrawn</span>
            </div>
            <p className="text-lg font-bold">45,000 TZS</p>
          </div>
          <div className="bg-glass rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-gold-400" />
              <span className="text-xs text-gray-400">Package</span>
            </div>
            <p className="text-lg font-bold capitalize">{MOCK_USER.packageType}</p>
          </div>
        </motion.div>

        {/* Referral Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-5 border border-white/10"
        >
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-400" />
            Referral Program
          </h3>
          <p className="text-sm text-gray-400 mb-3">Earn 10% commission from your referrals</p>
          <div className="flex items-center gap-2 bg-navy-900/50 rounded-xl p-3 border border-white/5">
            <code className="text-sm text-gold-400 flex-1 truncate">
              https://tanzamine.com/ref/{MOCK_USER.referralCode}
            </code>
            <button
              onClick={copyReferral}
              className="p-2 bg-orange-500/20 rounded-lg hover:bg-orange-500/30 transition"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-orange-400" />}
            </button>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-glass rounded-2xl p-5 border border-white/10"
        >
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold-400" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { type: "claim", amount: 9000, time: "3 hours ago", icon: Pickaxe, color: "text-orange-400", bg: "bg-orange-500/10" },
              { type: "referral", amount: 5000, time: "Yesterday", icon: Users, color: "text-green-400", bg: "bg-green-500/10" },
              { type: "friend_claim", amount: 3750, time: "5 hours ago", icon: Gift, color: "text-blue-400", bg: "bg-blue-500/10" },
              { type: "withdrawal", amount: 20000, time: "2 days ago", icon: ArrowUpRight, color: "text-red-400", bg: "bg-red-500/10" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium capitalize">{item.type.replace("_", " ")}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
                <span className={`font-bold ${item.type === "withdrawal" ? "text-red-400" : "text-green-400"}`}>
                  {item.type === "withdrawal" ? "-" : "+"}{item.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Claim Success Modal */}
      <AnimatePresence>
        {showClaimModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-gold-400/30 text-center max-w-sm w-full"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400/20 to-orange-500/20 flex items-center justify-center glow-green"
              >
                <Gem className="w-10 h-10 text-gold-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gradient-gold mb-2">Claimed!</h2>
              <p className="text-3xl font-bold text-white mb-1">{claimedAmount.toFixed(2)} TZS</p>
              <p className="text-sm text-gray-400 mb-4">Added to your balance</p>
              <button
                onClick={() => setShowClaimModal(false)}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold"
              >
                Awesome!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === "social") router.push("/social/friends");
                  else if (item.id !== "home") router.push(`/${item.id}`);
                }}
                className="relative flex flex-col items-center gap-1 p-2 rounded-xl transition"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-orange-500/10 rounded-xl border border-orange-500/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-5 h-5 relative z-10 ${isActive ? "text-orange-400" : "text-gray-500"}`} />
                <span className={`text-xs relative z-10 ${isActive ? "text-orange-400 font-medium" : "text-gray-500"}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
