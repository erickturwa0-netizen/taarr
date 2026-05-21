"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Search, Users, UserPlus, Check, X,
  Zap, Crown, Gem, Shield, Clock, Filter
} from "lucide-react";

const MOCK_USERS = [
  { id: "u5", name: "David Kato", username: "david_k", package: "diamond", miningSpeed: 15000, isOnline: true, lastActive: new Date(), isFriend: false, requestSent: false },
  { id: "u6", name: "Emma Wilson", username: "emma_w", package: "gold", miningSpeed: 7000, isOnline: true, lastActive: new Date(), isFriend: false, requestSent: false },
  { id: "u7", name: "Frank Mushi", username: "frank_m", package: "silver", miningSpeed: 3000, isOnline: false, lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), isFriend: false, requestSent: false },
  { id: "u8", name: "Grace Thomas", username: "grace_t", package: "bronze", miningSpeed: 1000, isOnline: false, lastActive: new Date(Date.now() - 5 * 60 * 60 * 1000), isFriend: false, requestSent: false },
  { id: "u9", name: "Henry James", username: "henry_j", package: "diamond", miningSpeed: 15000, isOnline: true, lastActive: new Date(), isFriend: false, requestSent: false },
  { id: "u10", name: "Irene Kimaro", username: "irene_k", package: "gold", miningSpeed: 7000, isOnline: true, lastActive: new Date(), isFriend: false, requestSent: false },
];

export default function SearchUsersPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState(MOCK_USERS);
  const [filter, setFilter] = useState("all");

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         u.username.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === "online") return matchesSearch && u.isOnline;
    if (filter === "diamond") return matchesSearch && u.package === "diamond";
    return matchesSearch;
  });

  const handleSendRequest = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, requestSent: true } : u));
  };

  const getPackageIcon = (pkg: string) => {
    switch (pkg) {
      case "bronze": return <Shield className="w-4 h-4 text-orange-600" />;
      case "silver": return <Zap className="w-4 h-4 text-gray-400" />;
      case "gold": return <Crown className="w-4 h-4 text-yellow-400" />;
      case "diamond": return <Gem className="w-4 h-4 text-cyan-400" />;
      default: return <Shield className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/social/friends")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Find Friends</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or username..."
            className="w-full pl-10 pr-4 py-3 bg-navy-800 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { id: "all", label: "All Users" },
            { id: "online", label: "Online" },
            { id: "diamond", label: "Diamond" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                filter === f.id
                  ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                  : "bg-white/5 text-gray-400 border border-white/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-500">{filteredUsers.length} users found</p>

        {/* Users List */}
        <div className="space-y-3">
          {filteredUsers.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-glass rounded-2xl p-4 border border-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400/20 to-orange-500/20 flex items-center justify-center border border-white/10">
                    <Users className="w-6 h-6 text-gold-400" />
                  </div>
                  {user.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-navy-900" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold truncate">{user.name}</p>
                    {getPackageIcon(user.package)}
                  </div>
                  <p className="text-xs text-gray-500">@{user.username}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-400">{user.miningSpeed.toLocaleString()} TZS/hr</span>
                    <span className="text-xs text-gray-500 capitalize">{user.package}</span>
                  </div>
                </div>

                {user.requestSent ? (
                  <span className="px-3 py-2 bg-green-500/20 text-green-400 rounded-xl text-xs font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" /> Sent
                  </span>
                ) : (
                  <button
                    onClick={() => handleSendRequest(user.id)}
                    className="px-3 py-2 bg-orange-500/20 text-orange-400 rounded-xl text-xs font-medium flex items-center gap-1 hover:bg-orange-500/30 transition"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Add
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
