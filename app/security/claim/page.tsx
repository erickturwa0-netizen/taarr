"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Shield, ShieldCheck, ShieldOff, ShieldAlert,
  Zap, Crown, Gem, Clock, Check, X, AlertTriangle,
  TrendingUp, Users, Lock, Unlock, Sparkles, Bell,
  Timer, RefreshCw, Star, Gift
} from "lucide-react";
import {
  MOCK_SECURITY_CLAIM, MOCK_FRIEND_SUBSCRIPTION,
  SECURITY_CLAIM_WEEKLY_PRICE, getSecurityUnlockDuration,
  formatTimeRemaining
} from "@/lib/utils";

export default function SecurityClaimPage() {
  const router = useRouter();
  const [securityClaim, setSecurityClaim] = useState(MOCK_SECURITY_CLAIM);
  const [subscription] = useState(MOCK_FRIEND_SUBSCRIPTION);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("status");

  // Countdown timer
  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now();
      const expiry = securityClaim.expiresAt.getTime();
      setTimeLeft(Math.max(0, expiry - now));
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [securityClaim]);

  const isActive = securityClaim.isActive && timeLeft > 0;
  const canUnlock = subscription.referralsThisPeriod >= 3;
  const unlockDuration = getSecurityUnlockDuration(subscription.referralsThisPeriod);

  const handlePurchase = () => {
    if (!canUnlock) {
      setShowUnlockModal(true);
      return;
    }
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    setPurchasing(true);
    setTimeout(() => {
      setPurchasing(false);
      setShowPurchaseModal(false);
      setPurchaseSuccess(true);
      setSecurityClaim(prev => ({
        ...prev,
        isActive: true,
        purchasedAt: new Date(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        renewalCount: prev.renewalCount + 1,
      }));
      setTimeout(() => setPurchaseSuccess(false), 3000);
    }, 2000);
  };

  const getShieldLevel = () => {
    if (!isActive) return "inactive";
    const daysLeft = timeLeft / (1000 * 60 * 60 * 24);
    if (daysLeft <= 1) return "critical";
    if (daysLeft <= 3) return "warning";
    return "active";
  };

  const shieldConfig = {
    inactive: { icon: ShieldOff, color: "text-gray-500", bg: "bg-gray-500/10", border: "border-gray-500/20", glow: "" },
    critical: { icon: ShieldAlert, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", glow: "shadow-red-500/20" },
    warning: { icon: ShieldAlert, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", glow: "shadow-yellow-500/20" },
    active: { icon: ShieldCheck, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", glow: "shadow-green-500/20" },
  };

  const shield = shieldConfig[getShieldLevel()];
  const ShieldIcon = shield.icon;

  const autoClaimLogs = [
    { id: 1, amount: 9000, time: "2 hours ago", method: "auto" as const },
    { id: 2, amount: 12500, time: "5 hours ago", method: "auto" as const },
    { id: 3, amount: 7800, time: "8 hours ago", method: "auto" as const },
    { id: 4, amount: 11200, time: "11 hours ago", method: "auto" as const },
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Security Claim</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Shield Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative rounded-3xl p-6 border ${shield.border} ${shield.bg} overflow-hidden`}
        >
          {/* Animated background glow */}
          {isActive && (
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute inset-0 rounded-3xl ${shield.bg} blur-2xl`}
            />
          )}

          <div className="relative text-center">
            <motion.div
              animate={isActive ? { rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-navy-900 to-navy-800 flex items-center justify-center border-2 border-white/10"
            >
              <ShieldIcon className={`w-12 h-12 ${shield.color}`} />
            </motion.div>

            <h2 className={`text-2xl font-bold ${shield.color} mb-1`}>
              {isActive ? "Protected" : "Unprotected"}
            </h2>
            <p className="text-sm text-gray-400 mb-4">
              {isActive
                ? "Auto-claim is active. Friends cannot steal your rewards."
                : "Your rewards are vulnerable to friend claims. Activate protection now!"
              }
            </p>

            {isActive && (
              <div className="bg-navy-900/50 rounded-2xl p-4 border border-white/5">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span className="text-sm text-gray-400">Protection expires in</span>
                </div>
                <p className="text-3xl font-bold text-gradient-gold font-mono">
                  {formatTimeRemaining(timeLeft)}
                </p>
                <div className="mt-3 w-full bg-navy-800 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      getShieldLevel() === "critical" ? "bg-red-500" :
                      getShieldLevel() === "warning" ? "bg-yellow-500" :
                      "bg-green-500"
                    }`}
                    initial={{ width: "100%" }}
                    animate={{ width: `${(timeLeft / (7 * 24 * 60 * 60 * 1000)) * 100}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            )}

            {!isActive && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePurchase}
                className="mt-4 w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl font-bold text-lg glow-orange flex items-center justify-center gap-2"
              >
                <Shield className="w-6 h-6" />
                Activate Security Claim
              </motion.button>
            )}

            {isActive && getShieldLevel() !== "active" && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePurchase}
                className="mt-4 w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl font-bold glow-orange"
              >
                <RefreshCw className="w-5 h-5 inline mr-2" />
                Renew Now
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Pricing Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-glass rounded-2xl p-5 border border-white/10"
        >
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-400" />
            Security Claim Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-navy-900/50 rounded-xl">
              <span className="text-sm text-gray-400">Weekly Price</span>
              <span className="font-bold text-gradient-gold">{SECURITY_CLAIM_WEEKLY_PRICE.toLocaleString()} TZS</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-navy-900/50 rounded-xl">
              <span className="text-sm text-gray-400">Duration</span>
              <span className="font-bold">7 Days</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-navy-900/50 rounded-xl">
              <span className="text-sm text-gray-400">Auto Claim</span>
              <span className="text-green-400 font-medium flex items-center gap-1">
                <Check className="w-4 h-4" /> Enabled
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-navy-900/50 rounded-xl">
              <span className="text-sm text-gray-400">Friend Protection</span>
              <span className="text-green-400 font-medium flex items-center gap-1">
                <Lock className="w-4 h-4" /> Active
              </span>
            </div>
          </div>
        </motion.div>

        {/* Unlock Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl p-5 border ${
            canUnlock
              ? "bg-gradient-to-br from-green-500/10 to-emerald-600/10 border-green-500/20"
              : "bg-gradient-to-br from-red-500/10 to-orange-600/10 border-red-500/20"
          }`}
        >
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Lock className={`w-5 h-5 ${canUnlock ? "text-green-400" : "text-red-400"}`} />
            Unlock Requirements
          </h3>
          <p className="text-sm text-gray-400 mb-3">
            Invite referrals to unlock longer Security Claim durations
          </p>

          <div className="space-y-2">
            {[
              { count: 3, duration: 30, label: "1 Month" },
              { count: 6, duration: 60, label: "2 Months" },
              { count: 9, duration: 90, label: "3 Months" },
            ].map(req => (
              <div
                key={req.count}
                className={`flex items-center justify-between p-3 rounded-xl ${
                  subscription.referralsThisPeriod >= req.count
                    ? "bg-green-500/10 border border-green-500/20"
                    : "bg-white/5 border border-white/5"
                }`}
              >
                <div className="flex items-center gap-2">
                  {subscription.referralsThisPeriod >= req.count ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <X className="w-4 h-4 text-gray-600" />
                  )}
                  <span className={`text-sm ${subscription.referralsThisPeriod >= req.count ? "text-green-400" : "text-gray-500"}`}>
                    {req.count} referrals
                  </span>
                </div>
                <span className={`text-sm font-medium ${subscription.referralsThisPeriod >= req.count ? "text-green-400" : "text-gray-500"}`}>
                  Unlock {req.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 p-3 bg-navy-900/50 rounded-xl">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Your referrals (30 days)</span>
              <span className={`font-bold ${canUnlock ? "text-green-400" : "text-yellow-400"}`}>
                {subscription.referralsThisPeriod} / 3
              </span>
            </div>
            {canUnlock && (
              <p className="text-xs text-green-400 mt-1">
                ✓ You can purchase Security Claim. Unlock duration: {unlockDuration} days
              </p>
            )}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { id: "status", label: "Status" },
            { id: "logs", label: "Auto Claim Logs" },
            { id: "history", label: "History" },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                  : "bg-white/5 text-gray-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Auto Claim Logs */}
        {activeTab === "logs" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {autoClaimLogs.map((log, i) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-glass rounded-xl p-4 border border-white/5 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Auto Claim Successful</p>
                  <p className="text-xs text-gray-500">{log.time}</p>
                </div>
                <span className="font-bold text-green-400">+{log.amount.toLocaleString()} TZS</span>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === "history" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="bg-glass rounded-xl p-4 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Total Renewals</span>
                <span className="font-bold">{securityClaim.renewalCount}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">First Activated</span>
                <span className="text-sm">{securityClaim.purchasedAt.toLocaleDateString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Total Spent</span>
                <span className="font-bold text-gradient-gold">
                  {(securityClaim.renewalCount * SECURITY_CLAIM_WEEKLY_PRICE).toLocaleString()} TZS
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "status" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="bg-glass rounded-xl p-4 border border-white/5">
              <h4 className="font-bold mb-3 text-sm">Protection Features</h4>
              <div className="space-y-2">
                {[
                  { label: "Auto Claim Rewards", active: isActive },
                  { label: "Block Friend Claims", active: isActive },
                  { label: "Instant Collection", active: isActive },
                  { label: "Claim Notifications", active: isActive },
                ].map((feature, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-sm text-gray-400">{feature.label}</span>
                    {feature.active ? (
                      <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" /> Active
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded-full flex items-center gap-1">
                        <X className="w-3 h-3" /> Inactive
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {showPurchaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 p-6"
            >
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center border border-green-500/30">
                  <ShieldCheck className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-gradient-gold mb-1">Activate Security Claim</h2>
                <p className="text-gray-400 text-sm">Protect your rewards for 7 days</p>
              </div>

              <div className="bg-navy-900/50 rounded-2xl p-5 border border-white/5 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-400">Weekly Price</span>
                  <span className="text-2xl font-bold text-gradient-gold">{SECURITY_CLAIM_WEEKLY_PRICE.toLocaleString()} TZS</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Duration</span>
                  <span className="font-medium">7 Days</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-500">Unlock Status</span>
                  <span className="text-green-400">{unlockDuration} days available</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPurchase}
                  disabled={purchasing}
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/30 transition disabled:opacity-50"
                >
                  {purchasing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full mx-auto"
                    />
                  ) : (
                    "Confirm Purchase"
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unlock Required Modal */}
      <AnimatePresence>
        {showUnlockModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-red-500/20 text-center max-w-sm w-full"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <Lock className="w-10 h-10 text-red-400" />
              </div>
              <h2 className="text-xl font-bold mb-2">Unlock Required</h2>
              <p className="text-gray-400 text-sm mb-4">
                You need at least <span className="text-orange-400 font-bold">3 referrals</span> in the last 30 days to purchase Security Claim.
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Current: {subscription.referralsThisPeriod} / 3 referrals
              </p>
              <button
                onClick={() => { setShowUnlockModal(false); router.push("/team"); }}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold glow-orange"
              >
                Invite Friends
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Purchase Success */}
      <AnimatePresence>
        {purchaseSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-green-500/30 text-center max-w-sm w-full"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center glow-green"
              >
                <ShieldCheck className="w-12 h-12 text-green-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gradient-gold mb-2">Activated!</h2>
              <p className="text-gray-400">Your rewards are now protected for 7 days</p>
              <div className="mt-4 p-3 bg-green-500/10 rounded-xl border border-green-500/20">
                <p className="text-sm text-green-400">Auto-claim is now active</p>
                <p className="text-xs text-gray-500">Friends cannot steal your rewards</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: Shield, label: "Home", path: "/dashboard" },
            { id: "social", icon: Users, label: "Social", path: "/social/friends" },
            { id: "security", icon: ShieldCheck, label: "Security", path: "/security/claim" },
            { id: "withdraw", icon: ArrowLeft, label: "Withdraw", path: "/withdraw" },
            { id: "profile", icon: Star, label: "Profile", path: "/profile" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "security" ? "text-orange-400" : "text-gray-500"}`}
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
