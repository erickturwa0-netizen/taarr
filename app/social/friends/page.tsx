"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Users, UserPlus, Search, Shield, ShieldCheck, ShieldOff,
  Zap, Crown, Gem, Clock, Wifi, WifiOff, Gift, AlertTriangle,
  Check, X, MoreHorizontal, TrendingUp, Lock, ChevronRight,
  Bell, MessageCircle, Activity, Star
} from "lucide-react";
import {
  MOCK_FRIENDS, MOCK_FRIEND_REQUESTS, MOCK_FRIEND_SUBSCRIPTION,
  getOnlineStatusColor, FRIEND_SUBSCRIPTION_PRICE
} from "@/lib/utils";

export default function FriendsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("friends");
  const [searchQuery, setSearchQuery] = useState("");
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<string | null>(null);
  const [showClaimModal, setShowClaimModal] = useState<any>(null);
  const [claimedSuccess, setClaimedSuccess] = useState(false);
  const [friends, setFriends] = useState(MOCK_FRIENDS);
  const [requests, setRequests] = useState(MOCK_FRIEND_REQUESTS);
  const subscription = MOCK_FRIEND_SUBSCRIPTION;

  const filteredFriends = friends.filter(f =>
    f.friendName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.friendUsername.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onlineFriends = filteredFriends.filter(f => f.isOnline);
  const claimableFriends = filteredFriends.filter(f => f.friendClaimReady);

  const handleAcceptRequest = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const handleRejectRequest = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const handleRemoveFriend = (id: string) => {
    setFriends(prev => prev.filter(f => f.id !== id));
    setShowRemoveConfirm(null);
  };

  const handleClaimForFriend = (friend: any) => {
    setShowClaimModal(friend);
    setTimeout(() => {
      setShowClaimModal(null);
      setClaimedSuccess(true);
      setTimeout(() => setClaimedSuccess(false), 2500);
    }, 1500);
  };

  const getPackageIcon = (pkg: string) => {
    switch (pkg) {
      case "bronze": return <Zap className="w-4 h-4 text-orange-600" />;
      case "silver": return <Zap className="w-4 h-4 text-gray-400" />;
      case "gold": return <Crown className="w-4 h-4 text-yellow-400" />;
      case "diamond": return <Gem className="w-4 h-4 text-cyan-400" />;
      default: return <Zap className="w-4 h-4 text-gray-500" />;
    }
  };

  const isSubscriptionActive = subscription.isActive && new Date(subscription.expiresAt) > new Date();
  const canUseFriends = isSubscriptionActive && subscription.referralsThisPeriod >= 1;

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold">Social Hub</h1>
              <p className="text-xs text-gray-400">{friends.length} friends • {onlineFriends.length} online</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/social/search")}
            className="p-2 bg-orange-500/20 rounded-lg border border-orange-500/20 hover:bg-orange-500/30 transition"
          >
            <UserPlus className="w-5 h-5 text-orange-400" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Subscription Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl p-5 border ${
            canUseFriends
              ? "bg-gradient-to-br from-green-500/10 to-emerald-600/10 border-green-500/20"
              : "bg-gradient-to-br from-red-500/10 to-orange-600/10 border-red-500/20"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {canUseFriends ? (
                <ShieldCheck className="w-6 h-6 text-green-400" />
              ) : (
                <Lock className="w-6 h-6 text-red-400" />
              )}
              <span className="font-bold">Friend System</span>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${
              canUseFriends ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
            }`}>
              {canUseFriends ? "Active" : "Locked"}
            </span>
          </div>

          {canUseFriends ? (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subscription</span>
                <span className="text-green-400">Active until {subscription.expiresAt.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Referrals this month</span>
                <span className="text-green-400">{subscription.referralsThisPeriod}/1 ✓</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-400">
                {subscription.referralsThisPeriod < 1
                  ? "Invite at least 1 referral to unlock friend features"
                  : "Your subscription has expired. Renew to continue using friend features."
                }
              </p>
              <button className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-medium text-sm glow-orange">
                Renew Subscription — {FRIEND_SUBSCRIPTION_PRICE.toLocaleString()} TZS/month
              </button>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { id: "friends", label: `Friends (${friends.length})`, icon: Users },
            { id: "requests", label: `Requests (${requests.length})`, icon: UserPlus },
            { id: "claimable", label: `Claimable (${claimableFriends.length})`, icon: Gift },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 ${
                activeTab === tab.id
                  ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                  : "bg-white/5 text-gray-400"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        {activeTab === "friends" && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search friends..."
              className="w-full pl-10 pr-4 py-3 bg-navy-800 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none text-sm"
            />
          </div>
        )}

        {/* Friends List */}
        {activeTab === "friends" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {filteredFriends.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No friends found</p>
              </div>
            ) : (
              filteredFriends.map((friend, i) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-glass rounded-2xl p-4 border border-white/5 hover:border-white/10 transition"
                >
                  <div className="flex items-center gap-3">
                    {/* Avatar with online indicator */}
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400/20 to-orange-500/20 flex items-center justify-center border border-white/10">
                        <Users className="w-7 h-7 text-gold-400" />
                      </div>
                      <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-navy-900 ${getOnlineStatusColor(friend.lastActive)}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold truncate">{friend.friendName}</p>
                        {getPackageIcon(friend.friendPackage)}
                      </div>
                      <p className="text-xs text-gray-500">@{friend.friendUsername}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {friend.friendMiningSpeed.toLocaleString()}/hr
                        </span>
                        <span className={`text-xs flex items-center gap-1 ${friend.isOnline ? "text-green-400" : "text-gray-500"}`}>
                          {friend.isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                          {friend.isOnline ? "Online" : "Offline"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {friend.friendClaimReady && (
                        <span className="px-2 py-0.5 bg-orange-500/20 text-orange-400 text-xs rounded-full animate-pulse">
                          Claim Ready!
                        </span>
                      )}
                      <button
                        onClick={() => setShowRemoveConfirm(friend.id)}
                        className="p-1.5 hover:bg-red-500/10 rounded-lg transition"
                      >
                        <X className="w-4 h-4 text-gray-500 hover:text-red-400" />
                      </button>
                    </div>
                  </div>

                  {/* Friend Mining Preview */}
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-orange-400" />
                        <span className="text-xs text-gray-400">Mining Status</span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {friend.friendClaimReady
                          ? `${friend.friendClaimableAmount.toLocaleString()} TZS ready`
                          : "Mining in progress..."
                        }
                      </span>
                    </div>
                    {friend.friendClaimReady && (
                      <button
                        onClick={() => handleClaimForFriend(friend)}
                        className="mt-2 w-full py-2 bg-gradient-to-r from-orange-500 to-gold-400 rounded-xl text-sm font-bold glow-orange flex items-center justify-center gap-2"
                      >
                        <Gift className="w-4 h-4" />
                        Claim for Friend (30% Reward)
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {requests.length === 0 ? (
              <div className="text-center py-12">
                <UserPlus className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No pending requests</p>
              </div>
            ) : (
              requests.map((req, i) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-glass rounded-2xl p-4 border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400/20 to-orange-500/20 flex items-center justify-center border border-white/10">
                      <Users className="w-7 h-7 text-gold-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold">{req.senderName}</p>
                        {getPackageIcon(req.senderPackage)}
                      </div>
                      <p className="text-xs text-gray-500">@{req.senderUsername}</p>
                      <p className="text-xs text-gray-600 mt-1">Sent {req.createdAt.toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleAcceptRequest(req.id)}
                      className="flex-1 py-2.5 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" /> Accept
                    </button>
                    <button
                      onClick={() => handleRejectRequest(req.id)}
                      className="flex-1 py-2.5 bg-white/5 rounded-xl text-sm font-bold text-gray-400 hover:bg-white/10 transition flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        )}

        {/* Claimable Tab */}
        {activeTab === "claimable" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {claimableFriends.length === 0 ? (
              <div className="text-center py-12">
                <Gift className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">No claimable rewards from friends</p>
              </div>
            ) : (
              claimableFriends.map((friend, i) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gradient-to-br from-orange-500/10 to-gold-400/10 rounded-2xl p-5 border border-orange-500/20"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400/30 to-orange-500/30 flex items-center justify-center">
                      <Users className="w-6 h-6 text-gold-400" />
                    </div>
                    <div>
                      <p className="font-bold">{friend.friendName}</p>
                      <p className="text-xs text-gray-400">@{friend.friendUsername}</p>
                    </div>
                  </div>

                  <div className="bg-navy-900/50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-400">Total Claimable</span>
                      <span className="text-2xl font-bold text-gradient-gold">{friend.friendClaimableAmount.toLocaleString()} TZS</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Your share (30%)</span>
                      <span className="text-orange-400 font-medium">{(friend.friendClaimableAmount * 0.3).toFixed(0)} TZS</span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-gray-500">Friend keeps (70%)</span>
                      <span className="text-green-400 font-medium">{(friend.friendClaimableAmount * 0.7).toFixed(0)} TZS</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleClaimForFriend(friend)}
                    className="w-full py-3 bg-gradient-to-r from-orange-500 to-gold-400 rounded-xl font-bold glow-orange flex items-center justify-center gap-2"
                  >
                    <Gift className="w-5 h-5" />
                    Claim for Friend Now
                  </button>
                </motion.div>
              ))
            )}
          </motion.div>
        )}
      </div>

      {/* Remove Friend Confirm */}
      <AnimatePresence>
        {showRemoveConfirm && (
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
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-white/10 text-center max-w-sm w-full"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                <Users className="w-8 h-8 text-red-400" />
              </div>
              <h2 className="text-xl font-bold mb-2">Remove Friend?</h2>
              <p className="text-gray-400 text-sm mb-6">This action cannot be undone. You will need to send a new request to reconnect.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowRemoveConfirm(null)}
                  className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleRemoveFriend(showRemoveConfirm)}
                  className="flex-1 py-3 bg-red-500 rounded-xl font-medium hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Claim Processing Modal */}
      <AnimatePresence>
        {showClaimModal && (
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
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-orange-500/30 text-center max-w-sm w-full"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-orange-500/20 border-t-orange-500"
              />
              <h2 className="text-xl font-bold text-gradient-gold mb-2">Claiming...</h2>
              <p className="text-gray-400">Processing claim for {showClaimModal.friendName}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Claim Success */}
      <AnimatePresence>
        {claimedSuccess && (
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
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center glow-green"
              >
                <Gift className="w-10 h-10 text-green-400" />
              </motion.div>
              <h2 className="text-xl font-bold text-gradient-gold mb-2">Claim Successful!</h2>
              <p className="text-gray-400">You earned 30% of your friend&apos;s reward</p>
              <p className="text-2xl font-bold text-green-400 mt-2">+3,750 TZS</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: Users, label: "Home", path: "/dashboard" },
            { id: "social", icon: MessageCircle, label: "Social", path: "/social/friends" },
            { id: "recharge", icon: Zap, label: "Recharge", path: "/recharge" },
            { id: "withdraw", icon: ArrowLeft, label: "Withdraw", path: "/withdraw" },
            { id: "profile", icon: Star, label: "Profile", path: "/profile" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "social" ? "text-orange-400" : "text-gray-500"}`}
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
