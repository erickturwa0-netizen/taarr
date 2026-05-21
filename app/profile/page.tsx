"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, User, Mail, Phone, Shield, LogOut, Settings,
  Camera, ChevronRight, Bell, Lock, FileText, Check, X,
  Crown, Gem, Zap, Award
} from "lucide-react";

const MOCK_USER = {
  fullName: "John Mwakalinga",
  username: "jmwaka",
  email: "john@example.com",
  phone: "+255 712 345 678",
  packageType: "silver",
  vipLevel: 2,
  kycVerified: false,
  joinedDate: "2026-01-15",
  totalEarned: 245000,
  avatar: null,
};

const VIP_LEVELS = [
  { level: 1, name: "Bronze", icon: Shield, color: "text-orange-600" },
  { level: 2, name: "Silver", icon: Zap, color: "text-gray-400" },
  { level: 3, name: "Gold", icon: Crown, color: "text-yellow-400" },
  { level: 4, name: "Diamond", icon: Gem, color: "text-cyan-400" },
  { level: 5, name: "Platinum", icon: Award, color: "text-purple-400" },
];

export default function ProfilePage() {
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showKycModal, setShowKycModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [editForm, setEditForm] = useState({ ...MOCK_USER });
  const [kycFile, setKycFile] = useState<File | null>(null);

  const handleSaveProfile = () => {
    setShowEditModal(false);
  };

  const handleKycSubmit = () => {
    setShowKycModal(false);
    setKycFile(null);
  };

  const handleLogout = () => {
    router.push("/auth/login");
  };

  const menuItems = [
    { icon: User, label: "Edit Profile", action: () => setShowEditModal(true) },
    { icon: FileText, label: "KYC Verification", action: () => setShowKycModal(true), badge: MOCK_USER.kycVerified ? "Verified" : "Pending" },
    { icon: Lock, label: "Change Password", action: () => setShowPasswordModal(true) },
    { icon: Bell, label: "Notifications", action: () => {} },
    { icon: Settings, label: "Security Settings", action: () => {} },
  ];

  const currentVip = VIP_LEVELS[MOCK_USER.vipLevel - 1] || VIP_LEVELS[0];
  const VipIcon = currentVip.icon;

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Profile</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-6 border border-white/10 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-400/30 to-orange-500/30 flex items-center justify-center border-2 border-gold-400/30 mx-auto">
              <User className="w-12 h-12 text-gold-400" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center border-2 border-navy-900">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <h2 className="text-xl font-bold mb-1">{MOCK_USER.fullName}</h2>
          <p className="text-sm text-gray-400 mb-3">@{MOCK_USER.username}</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-white/5 ${currentVip.color}`}>
              <VipIcon className="w-3 h-3" />
              VIP {MOCK_USER.vipLevel} - {currentVip.name}
            </span>
            <span className={`text-xs px-3 py-1 rounded-full ${MOCK_USER.kycVerified ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
              {MOCK_USER.kycVerified ? "KYC Verified" : "KYC Pending"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-lg font-bold text-gradient-gold">{MOCK_USER.totalEarned.toLocaleString()}</p>
              <p className="text-xs text-gray-400">Total Earned</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-lg font-bold text-orange-400">Silver</p>
              <p className="text-xs text-gray-400">Package</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-lg font-bold text-green-400">{MOCK_USER.joinedDate}</p>
              <p className="text-xs text-gray-400">Joined</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-glass rounded-2xl p-5 border border-white/10 space-y-4"
        >
          <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider">Account Info</h3>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-500" />
            <div className="flex-1">
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-sm">{MOCK_USER.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-500" />
            <div className="flex-1">
              <p className="text-xs text-gray-400">Phone</p>
              <p className="text-sm">{MOCK_USER.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-gray-500" />
            <div className="flex-1">
              <p className="text-xs text-gray-400">User ID</p>
              <p className="text-sm font-mono">TZN-USER-7829</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-glass rounded-2xl border border-white/10 overflow-hidden"
        >
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition border-b border-white/5 last:border-0"
            >
              <item.icon className="w-5 h-5 text-gray-400" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${item.badge === "Verified" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 hover:bg-red-500/20 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {showEditModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gradient-gold">Edit Profile</h2>
                <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-white/5 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input type="text" value={editForm.fullName} onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <div><label className="block text-sm text-gray-400 mb-2">Username</label>
                  <input type="text" value={editForm.username} onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <div><label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                  <input type="tel" value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <button onClick={handleSaveProfile} className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold glow-orange">Save Changes</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showKycModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gradient-gold">KYC Verification</h2>
                <button onClick={() => setShowKycModal(false)} className="p-2 hover:bg-white/5 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-gray-400">Upload your National ID or Passport for verification</p>
                <div className="relative">
                  <input type="file" accept="image/*" onChange={(e) => setKycFile(e.target.files?.[0] || null)} className="hidden" id="kyc-upload" />
                  <label htmlFor="kyc-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-orange-500/50 transition">
                    {kycFile ? (
                      <div className="text-center"><Check className="w-8 h-8 text-green-400 mx-auto mb-2" /><p className="text-sm text-green-400">{kycFile.name}</p></div>
                    ) : (
                      <><Camera className="w-8 h-8 text-gray-500 mb-2" /><p className="text-sm text-gray-400">Click to upload ID document</p></>
                    )}
                  </label>
                </div>
                <button onClick={handleKycSubmit} disabled={!kycFile} className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold glow-orange disabled:opacity-50">Submit for Verification</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPasswordModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gradient-gold">Change Password</h2>
                <button onClick={() => setShowPasswordModal(false)} className="p-2 hover:bg-white/5 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm text-gray-400 mb-2">Current Password</label><input type="password" className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <div><label className="block text-sm text-gray-400 mb-2">New Password</label><input type="password" className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <div><label className="block text-sm text-gray-400 mb-2">Confirm New Password</label><input type="password" className="w-full px-4 py-3 bg-navy-900 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none" /></div>
                <button onClick={() => setShowPasswordModal(false)} className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold glow-orange">Update Password</button>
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
              <p className="text-gray-400 text-sm mb-6">Are you sure you want to logout from your account?</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-3 bg-white/5 rounded-xl font-medium hover:bg-white/10 transition">Cancel</button>
                <button onClick={handleLogout} className="flex-1 py-3 bg-red-500 rounded-xl font-medium hover:bg-red-600 transition">Logout</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: User, label: "Home", path: "/dashboard" },
            { id: "mining", icon: Zap, label: "Mining", path: "/dashboard" },
            { id: "recharge", icon: Shield, label: "Recharge", path: "/recharge" },
            { id: "withdraw", icon: ArrowLeft, label: "Withdraw", path: "/withdraw" },
            { id: "profile", icon: User, label: "Profile", path: "/profile" },
          ].map((item) => (
            <button key={item.id} onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "profile" ? "text-orange-400" : "text-gray-500"}`}>
              <item.icon className="w-5 h-5" /><span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
